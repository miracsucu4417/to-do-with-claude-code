import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readJSON, writeJSON } from '../utils/db.js';

const router = Router();

// GET /api/categories
router.get('/', (req, res) => {
  const categories = readJSON('categories.json');
  res.json(categories);
});

// POST /api/categories
router.post('/', (req, res) => {
  const { name } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Kategori adı zorunludur.' });
  }

  const categories = readJSON('categories.json');

  const exists = categories.some(
    (c) => c.name.toLowerCase() === name.trim().toLowerCase()
  );
  if (exists) {
    return res.status(409).json({ error: 'Bu kategori zaten mevcut.' });
  }

  const newCategory = {
    id: uuidv4(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
  };

  categories.push(newCategory);
  writeJSON('categories.json', categories);

  res.status(201).json(newCategory);
});

// DELETE /api/categories/:id
router.delete('/:id', (req, res) => {
  const categories = readJSON('categories.json');
  const index = categories.findIndex((c) => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Kategori bulunamadı.' });
  }

  // Kategoriye bağlı todo'ların categoryId'sini null yap
  const todos = readJSON('todos.json');
  const updatedTodos = todos.map((t) =>
    t.categoryId === req.params.id ? { ...t, categoryId: null } : t
  );
  writeJSON('todos.json', updatedTodos);

  const deleted = categories.splice(index, 1)[0];
  writeJSON('categories.json', categories);

  res.json(deleted);
});

export default router;
