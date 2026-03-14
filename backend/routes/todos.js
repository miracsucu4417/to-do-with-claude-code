import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readJSON, writeJSON } from '../utils/db.js';

const router = Router();

// GET /api/todos?search=&category=&completed=
router.get('/', (req, res) => {
  let todos = readJSON('todos.json');
  const { search, category, completed } = req.query;

  if (search) {
    const q = search.toLowerCase();
    todos = todos.filter((t) => t.title.toLowerCase().includes(q));
  }

  if (category) {
    todos = todos.filter((t) => t.categoryId === category);
  }

  if (completed !== undefined) {
    const isDone = completed === 'true';
    todos = todos.filter((t) => t.completed === isDone);
  }

  res.json(todos);
});

// POST /api/todos
router.post('/', (req, res) => {
  const { title, description, categoryId } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title zorunludur.' });
  }

  const todos = readJSON('todos.json');

  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    description: description?.trim() || '',
    categoryId: categoryId || null,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  writeJSON('todos.json', todos);

  res.status(201).json(newTodo);
});

// PUT /api/todos/:id
router.put('/:id', (req, res) => {
  const todos = readJSON('todos.json');
  const index = todos.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo bulunamadı.' });
  }

  const { title, description, categoryId, completed } = req.body;

  if (title !== undefined && title.trim() === '') {
    return res.status(400).json({ error: 'Title boş olamaz.' });
  }

  const updated = {
    ...todos[index],
    ...(title !== undefined && { title: title.trim() }),
    ...(description !== undefined && { description: description.trim() }),
    ...(categoryId !== undefined && { categoryId }),
    ...(completed !== undefined && { completed }),
  };

  todos[index] = updated;
  writeJSON('todos.json', todos);

  res.json(updated);
});

// DELETE /api/todos/:id
router.delete('/:id', (req, res) => {
  const todos = readJSON('todos.json');
  const index = todos.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo bulunamadı.' });
  }

  const deleted = todos.splice(index, 1)[0];
  writeJSON('todos.json', todos);

  res.json(deleted);
});

export default router;
