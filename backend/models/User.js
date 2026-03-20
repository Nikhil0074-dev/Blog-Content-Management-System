const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(name, email, password, role = 'visitor') {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    return new Promise((resolve, reject) => {
      db.query(sql, [name, email, hashedPassword, role], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [email], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async findById(id) {
    const sql = 'SELECT user_id, name, email, role, created_at FROM users WHERE user_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async getAll() {
    const sql = 'SELECT user_id, name, email, role, created_at FROM users ORDER BY created_at DESC';
    return new Promise((resolve, reject) => {
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async update(id, name, email, role) {
    const sql = 'UPDATE users SET name = ?, email = ?, role = ? WHERE user_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [name, email, role, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async delete(id) {
    const sql = 'DELETE FROM users WHERE user_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;

