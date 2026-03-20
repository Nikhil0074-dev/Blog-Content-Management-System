const db = require('../config/database');

class Media {
  static async create(filename, filepath, mimetype, size, title, altText, uploadedBy) {
    const sql = `INSERT INTO media (filename, filepath, mimetype, size, title, alt_text, uploaded_by) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    return new Promise((resolve, reject) => {
      db.query(sql, [filename, filepath, mimetype, size, title, altText, uploadedBy], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async findById(id) {
    const sql = 'SELECT * FROM media WHERE media_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async getAll() {
    const sql = 'SELECT * FROM media ORDER BY created_at DESC';
    return new Promise((resolve, reject) => {
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async getByUser(userId) {
    const sql = 'SELECT * FROM media WHERE uploaded_by = ? ORDER BY created_at DESC';
    return new Promise((resolve, reject) => {
      db.query(sql, [userId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async update(id, title, altText) {
    const sql = 'UPDATE media SET title = ?, alt_text = ? WHERE media_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [title, altText, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async delete(id) {
    const sql = 'DELETE FROM media WHERE media_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async search(keyword) {
    const sql = `SELECT * FROM media WHERE title LIKE ? OR filename LIKE ? ORDER BY created_at DESC`;
    const searchTerm = `%${keyword}%`;
    return new Promise((resolve, reject) => {
      db.query(sql, [searchTerm, searchTerm], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }
}

module.exports = Media;

