import dotenv from 'dotenv';
dotenv.config({ path: '../.env' }); // Load .env

import app from './app.js';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
