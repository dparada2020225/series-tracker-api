const express = require('express');
const router = express.Router();
const { pool } = require('./db');

// GET /series
router.get('/series', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM series ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /series/:id
router.get('/series/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM series WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /series
router.post('/series', async (req, res) => {
  const { title, genre, status, rating, image_url } = req.body;
  if (!title) return res.status(400).json({ error: 'El título es requerido' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO series (title, genre, status, rating, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, genre, status, rating, image_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /series/:id
router.put('/series/:id', async (req, res) => {
  const { title, genre, status, rating, image_url } = req.body;
  if (!title) return res.status(400).json({ error: 'El título es requerido' });
  try {
    const { rows } = await pool.query(
      'UPDATE series SET title=$1, genre=$2, status=$3, rating=$4, image_url=$5 WHERE id=$6 RETURNING *',
      [title, genre, status, rating, image_url, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /series/:id
router.delete('/series/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('DELETE FROM series WHERE id=$1 RETURNING *', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;