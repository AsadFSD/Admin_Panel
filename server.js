require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
}));

app.use(express.json());

const poolConfig = {
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  password: process.env.PG_PASSWORD,
  port: parseInt(process.env.PG_PORT, 10),
};

const pool = new Pool({ ...poolConfig, database: 'postgres' });

app.get('/databases', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT datname FROM pg_database WHERE datistemplate = false;'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching databases:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/tables', async (req, res) => {
  const { db } = req.query;
  if (!db) return res.status(400).json({ error: 'Missing db query parameter' });
  if (!/^\w+$/.test(db)) return res.status(400).json({ error: 'Invalid database name' });

  try {
    const tempPool = new Pool({ ...poolConfig, database: db });
    const result = await tempPool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';"
    );
    await tempPool.end();
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching tables:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/data', async (req, res) => {
  const { db, table } = req.query;
  if (!db || !table) return res.status(400).json({ error: 'Missing db or table query parameter' });
  if (!/^\w+$/.test(db) || !/^\w+$/.test(table))
    return res.status(400).json({ error: 'Invalid database or table name' });

  try {
    const tempPool = new Pool({ ...poolConfig, database: db });
    const result = await tempPool.query(`SELECT * FROM ${table} LIMIT 100;`);
    await tempPool.end();
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching table data:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = parseInt(process.env.PORT, 10) || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
