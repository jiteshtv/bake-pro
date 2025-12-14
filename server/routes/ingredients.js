const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all ingredients
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM ingredients ORDER BY name ASC'
    );

    res.json({ ingredients: result.rows });
  } catch (error) {
    console.error('Get ingredients error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create ingredient
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, category } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Ingredient name is required' });
    }

    // Check if ingredient already exists
    const existing = await pool.query(
      'SELECT * FROM ingredients WHERE LOWER(name) = LOWER($1)',
      [name]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Ingredient already exists' });
    }

    const result = await pool.query(
      'INSERT INTO ingredients (name, category) VALUES ($1, $2) RETURNING *',
      [name, category || null]
    );

    res.status(201).json({ message: 'Ingredient created successfully', ingredient: result.rows[0] });
  } catch (error) {
    console.error('Create ingredient error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update ingredient
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category } = req.body;

    const result = await pool.query(
      'UPDATE ingredients SET name = COALESCE($1, name), category = COALESCE($2, category) WHERE id = $3 RETURNING *',
      [name, category, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Ingredient not found' });
    }

    res.json({ message: 'Ingredient updated successfully', ingredient: result.rows[0] });
  } catch (error) {
    console.error('Update ingredient error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete ingredient
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ingredient is used in any recipe
    const used = await pool.query(
      'SELECT COUNT(*) as count FROM recipe_ingredients WHERE ingredient_id = $1',
      [id]
    );

    if (parseInt(used.rows[0].count) > 0) {
      return res.status(400).json({ message: 'Cannot delete ingredient that is used in recipes' });
    }

    const result = await pool.query('DELETE FROM ingredients WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Ingredient not found' });
    }

    res.json({ message: 'Ingredient deleted successfully' });
  } catch (error) {
    console.error('Delete ingredient error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


