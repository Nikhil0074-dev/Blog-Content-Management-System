const db = require('../config/database');

class Comment {
  static async create(postId, userId, userName, userEmail, commentText, parentCommentId = null) {
    const sql = `INSERT INTO comments (post_id, user_id, user_name, user_email, comment_text, parent_comment_id) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    return new Promise((resolve, reject) => {
      db.query(sql, [postId, userId, userName, userEmail, commentText, parentCommentId], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async findById(id) {
    const sql = 'SELECT * FROM comments WHERE comment_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async getByPost(postId, status = 'approved') {
    let sql = `SELECT * FROM comments WHERE post_id = ?`;
    if (status) {
      sql += ` AND status = '${status}'`;
    }
    sql += ` ORDER BY created_at DESC`;
    
    return new Promise((resolve, reject) => {
      db.query(sql, [postId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async getReplies(commentId) {
    const sql = `SELECT * FROM comments WHERE parent_comment_id = ? AND status = 'approved' ORDER BY created_at ASC`;
    return new Promise((resolve, reject) => {
      db.query(sql, [commentId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async update(id, commentText, status) {
    const sql = 'UPDATE comments SET comment_text = ?, status = ? WHERE comment_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [commentText, status, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async updateStatus(id, status) {
    const sql = 'UPDATE comments SET status = ? WHERE comment_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [status, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async delete(id) {
    const sql = 'DELETE FROM comments WHERE comment_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async getAll(status = null) {
    let sql = `SELECT c.*, p.title as post_title, u.name as user_name 
               FROM comments c 
               LEFT JOIN posts p ON c.post_id = p.post_id 
               LEFT JOIN users u ON c.user_id = u.user_id`;
    
    if (status) {
      sql += ` WHERE c.status = '${status}'`;
    }
    
    sql += ` ORDER BY c.created_at DESC`;
    
    return new Promise((resolve, reject) => {
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }
}

module.exports = Comment;

