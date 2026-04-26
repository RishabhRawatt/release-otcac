import pool from './index.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seed = async () => {
  try {
    console.log('⏳ Connecting to database...');
    
    // 1. Read schema.sql and create table
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
    
    console.log('🛠️ Dropping old table & running schema...');
    await pool.query('DROP TABLE IF EXISTS releases;');
    await pool.query(schemaSql);

    // 2. Insert dummy data
    console.log('🌱 Inserting sample releases...');
    
    const sampleReleases = [
      {
        name: 'Version 1.0.1',
        date: '2022-09-20T00:00:00Z',
        additional_info: 'Hotfix for login bug.',
        steps_state: {
          code_freeze: true,
          tests_passing: true,
          staging_deployed: true,
          qa_sign_off: true,
          changelog_updated: true,
          security_review: true,
          prod_deployed: true,
          smoke_tests: true,
          monitoring_confirmed: true
        }
      },
      {
        name: 'Version 1.1.0',
        date: '2022-10-10T00:00:00Z',
        additional_info: 'Minor feature update.',
        steps_state: {
          code_freeze: true,
          tests_passing: true,
          staging_deployed: false
        }
      },
      {
        name: 'Version 2 (beta)',
        date: '2022-11-01T00:00:00Z',
        additional_info: 'Major UI overhaul. Watch out for breaking changes.',
        steps_state: {}
      }
    ];

    for (const release of sampleReleases) {
      await pool.query(
        'INSERT INTO releases (name, date, additional_info, steps_state) VALUES ($1, $2, $3, $4)',
        [release.name, release.date, release.additional_info, release.steps_state]
      );
    }

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
};

seed();
