const express = require('express');
const router = express.Router();
const { pool } = require('./db');

// GET /series
router.get('/series', async (req, res) => {
  try {
    const { q, sort, order, page, limit } = req.query;

    const validSorts = ['title', 'rating', 'created_at', 'genre'];
    const validOrders = ['asc', 'desc'];

    const sortBy = validSorts.includes(sort) ? sort : 'created_at';
    const orderBy = validOrders.includes(order?.toLowerCase()) ? order.toUpperCase() : 'DESC';

    const pageNum = parseInt(page) > 0 ? parseInt(page) : 1;
    const limitNum = parseInt(limit) > 0 ? parseInt(limit) : 12;
    const offset = (pageNum - 1) * limitNum;

    let whereClause = '';
    const params = [];

    if (q && q.trim() !== '') {
      params.push(`%${q.trim()}%`);
      whereClause = `WHERE title ILIKE $1`;
    }

    const countQuery = `SELECT COUNT(*) FROM series ${whereClause}`;
    const countResult = await pool.query(countQuery, params);
    const total = parseInt(countResult.rows[0].count);

    params.push(limitNum);
    params.push(offset);

    const dataQuery = `
      SELECT * FROM series 
      ${whereClause}
      ORDER BY ${sortBy} ${orderBy}
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `;

    const { rows } = await pool.query(dataQuery, params);

    res.json({
      data: rows,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /series/:id
router.get('/series/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'El ID debe ser un número válido' });

  try {
    const { rows } = await pool.query('SELECT * FROM series WHERE id = $1', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// POST /series
router.post('/series', async (req, res) => {
  const { title, genre, status, rating, image_url } = req.body;

  const errors = [];
  if (!title || title.trim() === '') errors.push('El título es requerido');
  if (rating !== undefined && rating !== null && (isNaN(rating) || rating < 0 || rating > 10)) {
    errors.push('El rating debe ser un número entre 0 y 10');
  }
  const validStatuses = ['pendiente', 'viendo', 'completada'];
  if (status && !validStatuses.includes(status)) {
    errors.push('El estado debe ser: pendiente, viendo o completada');
  }
  if (errors.length > 0) return res.status(400).json({ errors });

  try {
    const { rows } = await pool.query(
      'INSERT INTO series (title, genre, status, rating, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title.trim(), genre || null, status || 'pendiente', rating || null, image_url || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// PUT /series/:id
router.put('/series/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'El ID debe ser un número válido' });

  const { title, genre, status, rating, image_url } = req.body;

  const errors = [];
  if (!title || title.trim() === '') errors.push('El título es requerido');
  if (rating !== undefined && rating !== null && (isNaN(rating) || rating < 0 || rating > 10)) {
    errors.push('El rating debe ser un número entre 0 y 10');
  }
  const validStatuses = ['pendiente', 'viendo', 'completada'];
  if (status && !validStatuses.includes(status)) {
    errors.push('El estado debe ser: pendiente, viendo o completada');
  }
  if (errors.length > 0) return res.status(400).json({ errors });

  try {
    const { rows } = await pool.query(
      'UPDATE series SET title=$1, genre=$2, status=$3, rating=$4, image_url=$5 WHERE id=$6 RETURNING *',
      [title.trim(), genre || null, status || 'pendiente', rating || null, image_url || null, id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// DELETE /series/:id
router.delete('/series/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'El ID debe ser un número válido' });

  try {
    const { rows } = await pool.query('DELETE FROM series WHERE id=$1 RETURNING *', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Serie no encontrada' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;