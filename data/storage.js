// Simple in-memory storage for demonstration
// In production, use a proper database like MongoDB, PostgreSQL, etc.

class Storage {
  constructor() {
    this.users = [
      {
        id: 1,
        username: 'john_doe',
        password: '$2a$10$8K1p/a0dqbOaooq17M7Wn.kNJf5sWk8F8EoqJ8D2L6YCyJ5vKYnGy', // password: "password123"
        email: 'john@example.com'
      },
      {
        id: 2,
        username: 'jane_smith',
        password: '$2a$10$8K1p/a0dqbOaooq17M7Wn.kNJf5sWk8F8EoqJ8D2L6YCyJ5vKYnGy', // password: "password123"
        email: 'jane@example.com'
      }
    ];

    this.tasks = [
      {
        id: 1,
        title: 'Complete project documentation',
        dueDate: '2024-12-31',
        userId: 1,
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Review code submissions',
        dueDate: '2024-12-25',
        userId: 1,
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Plan team meeting',
        dueDate: '2024-12-20',
        userId: 2,
        completed: true,
        createdAt: new Date().toISOString()
      }
    ];

    this.blacklistedTokens = new Set();
    this.nextUserId = this.users.length + 1;
    this.nextTaskId = this.tasks.length + 1;
  }

  // User methods
  findUserByUsername(username) {
    return this.users.find(user => user.username === username);
  }

  findUserById(id) {
    return this.users.find(user => user.id === id);
  }

  createUser(userData) {
    const user = {
      id: this.nextUserId++,
      ...userData,
      createdAt: new Date().toISOString()
    };
    this.users.push(user);
    return user;
  }

  // Task methods
  getTasksByUserId(userId) {
    return this.tasks.filter(task => task.userId === userId);
  }

  createTask(taskData) {
    const task = {
      id: this.nextTaskId++,
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  findTaskById(id, userId) {
    return this.tasks.find(task => task.id === id && task.userId === userId);
  }

  updateTask(id, userId, updateData) {
    const taskIndex = this.tasks.findIndex(task => task.id === id && task.userId === userId);
    if (taskIndex === -1) return null;

    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    return this.tasks[taskIndex];
  }

  deleteTask(id, userId) {
    const taskIndex = this.tasks.findIndex(task => task.id === id && task.userId === userId);
    if (taskIndex === -1) return false;

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  // Token blacklist methods
  blacklistToken(token) {
    this.blacklistedTokens.add(token);
  }

  isTokenBlacklisted(token) {
    return this.blacklistedTokens.has(token);
  }
}

// Singleton instance
const storage = new Storage();
module.exports = storage;