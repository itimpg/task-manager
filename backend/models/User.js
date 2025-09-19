// In-memory user storage (for simplicity - in production, use a database)
let users = [];
let userIdCounter = 1;

class User {
  constructor(username, email, password) {
    this.id = userIdCounter++;
    this.username = username;
    this.email = email;
    this.password = password; // This will be hashed before storing
    this.createdAt = new Date();
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static findByUsername(username) {
    return users.find(user => user.username === username);
  }

  static findById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  static create(userData) {
    const user = new User(userData.username, userData.email, userData.password);
    users.push(user);
    return user;
  }

  static getAll() {
    return users;
  }

  // Remove password from user object when returning to client
  toJSON() {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}

module.exports = User;