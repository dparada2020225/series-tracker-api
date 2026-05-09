const express = require('express');
const router = express.Router();
const { pool } = require('./db');

// POST /series/:id/rating
router.post('/series/:id/rating', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

  const { score, comment } = req.body;

  if (score === undefined || score === null) {
    return res.status(400).json({ error: 'El score es requerido' });
  }
  if (isNaN(score) || score < 0 || score > 10) {
    return res.status(400).json({ error: 'El score debe ser un número entre 0 y 10' });
  }

  try {
    const serie = await pool.query('SELECT id FROM series WHERE id = $1', [id]);
    if (serie.rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });

    const { rows } = await pool.query(
      'INSERT INTO ratings (serie_id, score, comment) VALUES ($1, $2, $3) RETURNING *',
      [id, score, comment || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /series/:id/rating
router.get('/series/:id/rating', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

  try {
    const serie = await pool.query('SELECT id FROM series WHERE id = $1', [id]);
    if (serie.rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });

    const { rows } = await pool.query(
      'SELECT * FROM ratings WHERE serie_id = $1 ORDER BY created_at DESC',
      [id]
    );

    const avg = rows.length > 0
      ? rows.reduce((acc, r) => acc + parseFloat(r.score), 0) / rows.length
      : null;

    res.json({
      serie_id: id,
      average: avg ? parseFloat(avg.toFixed(1)) : null,
      total: rows.length,
      ratings: rows
    });
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// DELETE /series/:id/rating/:ratingId
router.delete('/series/:id/rating/:ratingId', async (req, res) => {
  const id = parseInt(req.params.id);
  const ratingId = parseInt(req.params.ratingId);

  if (isNaN(id) || isNaN(ratingId)) return res.status(400).json({ error: 'IDs inválidos' });

  try {
    const { rows } = await pool.query(
      'DELETE FROM ratings WHERE id = $1 AND serie_id = $2 RETURNING *',
      [ratingId, id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Rating no encontrado' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;