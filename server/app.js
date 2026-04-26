import express from 'express';
import cors from 'cors';
import releasesRouter from './routes/releases.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || '*'
}));
app.use(express.json());

app.use('/api/releases', releasesRouter);

app.use(errorHandler);

export default app;
