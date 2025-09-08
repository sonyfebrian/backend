const express = require('express');
const storage = require('../data/storage');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes in this file are protected and require authentication
router.use(authenticateToken);

// GET /api/tasks - Get all tasks for authenticated user
router.get('/tasks', (req, res) => {
  try {
    const tasks = storage.getTasksByUserId(req.user.userId);
    
    res.json({
      message: 'Tasks retrieved successfully',
      count: tasks.length,
      tasks
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/tasks - Create a new task for authenticated user
router.post('/tasks', (req, res) => {
  try {
    const { title, dueDate } = req.body;

    // Validate input
    if (!title) {
      return res.status(400).json({ 
        error: 'Title is required' 
      });
    }

    if (!dueDate) {
      return res.status(400).json({ 
        error: 'Due date is required' 
      });
    }

    // Validate date format
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      return res.status(400).json({ 
        error: 'Invalid due date format. Use YYYY-MM-DD' 
      });
    }

    // Create task
    const taskData = {
      title: title.trim(),
      dueDate: dueDate,
      userId: req.user.userId
    };

    const newTask = storage.createTask(taskData);

    res.status(201).json({
      message: 'Task created successfully',
      task: newTask
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/tasks/:id - Update existing task for authenticated user
router.put('/tasks/:id', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { title, dueDate, completed } = req.body;

    // Validate task ID
    if (isNaN(taskId)) {
      return res.status(400).json({ 
        error: 'Invalid task ID' 
      });
    }

    // Find existing task
    const existingTask = storage.findTaskById(taskId, req.user.userId);
    if (!existingTask) {
      return res.status(404).json({ 
        error: 'Task not found' 
      });
    }

    // Prepare update data
    const updateData = {};

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ 
          error: 'Title cannot be empty' 
        });
      }
      updateData.title = title.trim();
    }

    if (dueDate !== undefined) {
      const date = new Date(dueDate);
      if (isNaN(date.getTime())) {
        return res.status(400).json({ 
          error: 'Invalid due date format. Use YYYY-MM-DD' 
        });
      }
      updateData.dueDate = dueDate;
    }

    if (completed !== undefined) {
      updateData.completed = Boolean(completed);
    }

    // Update task
    const updatedTask = storage.updateTask(taskId, req.user.userId, updateData);

    res.json({
      message: 'Task updated successfully',
      task: updatedTask
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/tasks/:id - Delete task for authenticated user
router.delete('/tasks/:id', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    // Validate task ID
    if (isNaN(taskId)) {
      return res.status(400).json({ 
        error: 'Invalid task ID' 
      });
    }

    // Delete task
    const deleted = storage.deleteTask(taskId, req.user.userId);

    if (!deleted) {
      return res.status(404).json({ 
        error: 'Task not found' 
      });
    }

    res.json({
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;