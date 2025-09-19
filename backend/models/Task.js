// In-memory task storage (for simplicity - in production, use a database)
let tasks = [];
let taskIdCounter = 1;

class Task {
  constructor(title, description, userId, status = 'pending') {
    this.id = taskIdCounter++;
    this.title = title;
    this.description = description;
    this.status = status; // 'pending', 'in-progress', 'done'
    this.userId = userId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static findById(id) {
    return tasks.find(task => task.id === parseInt(id));
  }

  static findByUserId(userId) {
    return tasks.filter(task => task.userId === parseInt(userId));
  }

  static create(taskData) {
    const task = new Task(
      taskData.title,
      taskData.description,
      taskData.userId,
      taskData.status
    );
    tasks.push(task);
    return task;
  }

  static update(id, updateData) {
    const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) return null;

    const task = tasks[taskIndex];
    
    // Update only provided fields
    if (updateData.title !== undefined) task.title = updateData.title;
    if (updateData.description !== undefined) task.description = updateData.description;
    if (updateData.status !== undefined) task.status = updateData.status;
    
    task.updatedAt = new Date();
    
    return task;
  }

  static delete(id) {
    const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) return false;
    
    tasks.splice(taskIndex, 1);
    return true;
  }

  static getAll() {
    return tasks;
  }

  // Validate status values
  static isValidStatus(status) {
    return ['pending', 'in-progress', 'done'].includes(status);
  }
}

module.exports = Task;