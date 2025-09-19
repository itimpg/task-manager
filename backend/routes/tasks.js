const express = require('express');
const { body, validationResult, param } = require('express-validator');
const Task = require('../models/Task');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all task routes
router.use(authenticateToken);

// Create a new task
router.post('/', [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title must not exceed 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'done'])
    .withMessage('Status must be one of: pending, in-progress, done')
], (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description = '', status = 'pending' } = req.body;

    // Create task
    const task = Task.create({
      title,
      description,
      status,
      userId: req.user.id
    });

    res.status(201).json({
      message: 'Task created successfully',
      task
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Internal server error while creating task' });
  }
});

// Get all tasks for the authenticated user
router.get('/', (req, res) => {
  try {
    const { status } = req.query;
    
    let userTasks = Task.findByUserId(req.user.id);

    // Filter by status if provided
    if (status && Task.isValidStatus(status)) {
      userTasks = userTasks.filter(task => task.status === status);
    }

    // Sort by most recent (createdAt descending)
    userTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      tasks: userTasks,
      count: userTasks.length
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Internal server error while fetching tasks' });
  }
});

// Get a specific task by ID
router.get('/:id', [
  param('id').isInt({ min: 1 }).withMessage('Task ID must be a positive integer')
], (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const taskId = parseInt(req.params.id);
    const task = Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if task belongs to the authenticated user
    if (task.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied: Task does not belong to you' });
    }

    res.json({ task });

  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ message: 'Internal server error while fetching task' });
  }
});

// Update a task
router.put('/:id', [
  param('id').isInt({ min: 1 }).withMessage('Task ID must be a positive integer'),
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 200 })
    .withMessage('Title must not exceed 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'done'])
    .withMessage('Status must be one of: pending, in-progress, done')
], (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const taskId = parseInt(req.params.id);
    const task = Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if task belongs to the authenticated user
    if (task.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied: Task does not belong to you' });
    }

    // Update task
    const updatedTask = Task.update(taskId, req.body);

    res.json({
      message: 'Task updated successfully',
      task: updatedTask
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Internal server error while updating task' });
  }
});

// Delete a task
router.delete('/:id', [
  param('id').isInt({ min: 1 }).withMessage('Task ID must be a positive integer')
], (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const taskId = parseInt(req.params.id);
    const task = Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if task belongs to the authenticated user
    if (task.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied: Task does not belong to you' });
    }

    // Delete task
    const deleted = Task.delete(taskId);

    if (deleted) {
      res.json({ message: 'Task deleted successfully' });
    } else {
      res.status(500).json({ message: 'Failed to delete task' });
    }

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Internal server error while deleting task' });
  }
});

module.exports = router;