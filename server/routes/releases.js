import express from 'express';
import pool from '../db/index.js';
import { STEPS, computeStatus } from '../constants/steps.js';

const router = express.Router();

const formatRelease = (release) => ({
  ...release,
  status: computeStatus(release.steps_state)
});

// GET /api/releases
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM releases ORDER BY date DESC');
    res.json(result.rows.map(formatRelease));
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// POST /api/releases
router.post('/', async (req, res, next) => {
  try {
    const { name, date, additional_info } = req.body;
    if (!name || !date) {
      return res.status(400).json({ error: 'name and date are required' });
    }
    const result = await pool.query(
      'INSERT INTO releases (name, date, additional_info, steps_state) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, date, additional_info || null, {}]
    );
    res.status(201).json(formatRelease(result.rows[0]));
  } catch (err) {
    next(err);
  }
});

// GET /api/releases/:id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM releases WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Release not found' });
    }
    res.json(formatRelease(result.rows[0]));
  } catch (err) {
    next(err);
  }
});

// PATCH /api/releases/:id/steps
router.patch('/:id/steps', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { stepId, completed } = req.body;
    
    const isValidStep = STEPS.some(s => s.id === stepId);
    if (!isValidStep || typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'Invalid stepId or missing completed boolean' });
    }

    // First get the release
    const releaseRes = await pool.query('SELECT steps_state FROM releases WHERE id = $1', [id]);
    if (releaseRes.rows.length === 0) {
      return res.status(404).json({ error: 'Release not found' });
    }

    const stepsState = releaseRes.rows[0].steps_state || {};
    stepsState[stepId] = completed;

    const result = await pool.query(
      'UPDATE releases SET steps_state = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [stepsState, id]
    );

    res.json(formatRelease(result.rows[0]));
  } catch (err) {
    next(err);
  }
});

// PATCH /api/releases/:id/info
router.patch('/:id/info', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { additional_info } = req.body;

    const result = await pool.query(
      'UPDATE releases SET additional_info = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [additional_info, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Release not found' });
    }

    res.json(formatRelease(result.rows[0]));
  } catch (err) {
    next(err);
  }
});

// PUT /api/releases/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { additional_info, steps_state } = req.body;

    const result = await pool.query(
      'UPDATE releases SET additional_info = $1, steps_state = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [additional_info, steps_state, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Release not found' });
    }

    res.json(formatRelease(result.rows[0]));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/releases/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM releases WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Release not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
