const express = require('express');
const router = express.Router();
const Todo = require('../models/todo');

// Get all todos
router.get('/', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// Create todo
router.post('/', async (req, res) => {
  const newTodo = new Todo({
    text: req.body.text,
  });
  const saved = await newTodo.save();
  res.json(saved);
});

// Update todo (text and/or completed)
router.put('/:id', async (req, res) => {
  const { text, completed } = req.body;
  const updatedTodo = await Todo.findByIdAndUpdate(
    req.params.id,
    { ...(text !== undefined && { text }), ...(completed !== undefined && { completed }) },
    { new: true }
  );
  res.json(updatedTodo);
});


// Delete todo
router.delete('/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
