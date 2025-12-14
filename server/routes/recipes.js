const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get all recipes for current user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.*, 
        COALESCE(
          json_agg(
            json_build_object(
              'id', ri.id,
              'ingredient_id', ri.ingredient_id,
              'ingredient_name', i.name,
              'measurement', ri.measurement,
              'unit', ri.unit,
              'base_portion', ri.base_portion
            )
          ) FILTER (WHERE ri.id IS NOT NULL),
          '[]'
        ) as ingredients
      FROM recipes r
      LEFT JOIN recipe_ingredients ri ON r.id = ri.recipe_id
      LEFT JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE r.user_id = $1
      GROUP BY r.id
      ORDER BY r.created_at DESC`,
      [req.user.id]
    );

    res.json({ recipes: result.rows });
  } catch (error) {
    console.error('Get recipes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single recipe
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const recipeResult = await pool.query(
      'SELECT * FROM recipes WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (recipeResult.rows.length === 0) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const recipe = recipeResult.rows[0];

    const ingredientsResult = await pool.query(
      `SELECT ri.*, i.name as ingredient_name
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.recipe_id = $1`,
      [id]
    );

    recipe.ingredients = ingredientsResult.rows;

    res.json({ recipe });
  } catch (error) {
    console.error('Get recipe error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create recipe
router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    const { name, description, instructions, base_portion, ingredients } = req.body;

    if (!name || !base_portion) {
      return res.status(400).json({ message: 'Name and base portion are required' });
    }

    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    // Parse ingredients if it's a string
    let ingredientsArray = [];
    if (ingredients) {
      ingredientsArray = typeof ingredients === 'string' ? JSON.parse(ingredients) : ingredients;
    }

    // Create recipe
    const recipeResult = await pool.query(
      `INSERT INTO recipes (name, description, instructions, base_portion, image_url, user_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [name, description || null, instructions || null, parseFloat(base_portion), imagePath, req.user.id]
    );

    const recipe = recipeResult.rows[0];

    // Add ingredients
    if (ingredientsArray.length > 0) {
      for (const ing of ingredientsArray) {
        await pool.query(
          `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, measurement, unit, base_portion)
          VALUES ($1, $2, $3, $4, $5)`,
          [recipe.id, ing.ingredient_id, parseFloat(ing.measurement), ing.unit, parseFloat(base_portion)]
        );
      }
    }

    // Fetch complete recipe with ingredients
    const ingredientsResult = await pool.query(
      `SELECT ri.*, i.name as ingredient_name
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.recipe_id = $1`,
      [recipe.id]
    );

    recipe.ingredients = ingredientsResult.rows;

    res.status(201).json({ message: 'Recipe created successfully', recipe });
  } catch (error) {
    console.error('Create recipe error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update recipe
router.put('/:id', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, instructions, base_portion, ingredients } = req.body;

    // Check if recipe exists and belongs to user
    const existingRecipe = await pool.query(
      'SELECT * FROM recipes WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (existingRecipe.rows.length === 0) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    let imagePath = existingRecipe.rows[0].image_url;
    if (req.file) {
      // Delete old image if exists
      if (imagePath) {
        const oldImagePath = path.join(__dirname, '..', imagePath);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      imagePath = `/uploads/${req.file.filename}`;
    }

    // Update recipe
    const updateResult = await pool.query(
      `UPDATE recipes 
      SET name = COALESCE($1, name),
          description = COALESCE($2, description),
          instructions = COALESCE($3, instructions),
          base_portion = COALESCE($4, base_portion),
          image_url = COALESCE($5, image_url),
          updated_at = NOW()
      WHERE id = $6 AND user_id = $7
      RETURNING *`,
      [name, description, instructions, base_portion ? parseFloat(base_portion) : null, imagePath, id, req.user.id]
    );

    // Update ingredients if provided
    if (ingredients) {
      const ingredientsArray = typeof ingredients === 'string' ? JSON.parse(ingredients) : ingredients;

      // Delete old ingredients
      await pool.query('DELETE FROM recipe_ingredients WHERE recipe_id = $1', [id]);

      // Add new ingredients
      for (const ing of ingredientsArray) {
        await pool.query(
          `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, measurement, unit, base_portion)
          VALUES ($1, $2, $3, $4, $5)`,
          [id, ing.ingredient_id, parseFloat(ing.measurement), ing.unit, parseFloat(base_portion || existingRecipe.rows[0].base_portion)]
        );
      }
    }

    // Fetch updated recipe
    const recipe = updateResult.rows[0];
    const ingredientsResult = await pool.query(
      `SELECT ri.*, i.name as ingredient_name
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.recipe_id = $1`,
      [id]
    );

    recipe.ingredients = ingredientsResult.rows;

    res.json({ message: 'Recipe updated successfully', recipe });
  } catch (error) {
    console.error('Update recipe error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete recipe
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if recipe exists and belongs to user
    const recipe = await pool.query(
      'SELECT * FROM recipes WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (recipe.rows.length === 0) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Delete image if exists
    if (recipe.rows[0].image_url) {
      const imagePath = path.join(__dirname, '..', recipe.rows[0].image_url);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Delete recipe (cascade will delete ingredients)
    await pool.query('DELETE FROM recipes WHERE id = $1', [id]);

    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    console.error('Delete recipe error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Calculate ingredients for a portion
router.get('/:id/calculate', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { portion } = req.query;

    if (!portion) {
      return res.status(400).json({ message: 'Portion is required' });
    }

    const portionSize = parseFloat(portion);

    // Get recipe
    const recipeResult = await pool.query(
      'SELECT * FROM recipes WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (recipeResult.rows.length === 0) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const recipe = recipeResult.rows[0];
    const ratio = portionSize / recipe.base_portion;

    // Get ingredients
    const ingredientsResult = await pool.query(
      `SELECT ri.*, i.name as ingredient_name
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.id
      WHERE ri.recipe_id = $1`,
      [id]
    );

    const calculatedIngredients = ingredientsResult.rows.map(ing => ({
      ...ing,
      calculated_measurement: (ing.measurement * ratio).toFixed(2),
      original_measurement: ing.measurement,
      ratio: ratio.toFixed(2)
    }));

    res.json({
      recipe: {
        ...recipe,
        requested_portion: portionSize,
        base_portion: recipe.base_portion
      },
      ingredients: calculatedIngredients
    });
  } catch (error) {
    console.error('Calculate ingredients error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


