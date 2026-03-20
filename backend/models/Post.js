const db = require('../config/database');

class Post {
  static async create(title, slug, content, authorId, categoryId = null, featuredImage = null, status = 'draft', publishDate = null) {
    const sql = `INSERT INTO posts (title, slug, content, author_id, category_id, featured_image, status, publish_date) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    return new Promise((resolve, reject) => {
      db.query(sql, [title, slug, content, authorId, categoryId, featuredImage, status, publishDate], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async findById(id) {
    const sql = `SELECT p.*, u.name as author_name, c.name as category_name 
                 FROM posts p 
                 LEFT JOIN users u ON p.author_id = u.user_id 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 WHERE p.post_id = ?`;
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async findBySlug(slug) {
    const sql = `SELECT p.*, u.name as author_name, c.name as category_name 
                 FROM posts p 
                 LEFT JOIN users u ON p.author_id = u.user_id 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 WHERE p.slug = ?`;
    return new Promise((resolve, reject) => {
      db.query(sql, [slug], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static async getAll(status = 'published') {
    let sql = `SELECT p.post_id, p.title, p.slug, p.excerpt, p.featured_image, p.publish_date, p.created_at, 
                      u.name as author_name, c.name as category_name
               FROM posts p 
               LEFT JOIN users u ON p.author_id = u.user_id 
               LEFT JOIN categories c ON p.category_id = c.category_id`;
    
    if (status) {
      sql += ` WHERE p.status = '${status}'`;
    }
    
    sql += ` ORDER BY p.publish_date DESC`;
    
    return new Promise((resolve, reject) => {
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async getByAuthor(authorId) {
    const sql = `SELECT * FROM posts WHERE author_id = ? ORDER BY created_at DESC`;
    return new Promise((resolve, reject) => {
      db.query(sql, [authorId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async update(id, data) {
    const { title, slug, content, categoryId, featuredImage, status, publishDate } = data;
    const sql = `UPDATE posts SET title = ?, slug = ?, content = ?, category_id = ?, 
                 featured_image = ?, status = ?, publish_date = ? WHERE post_id = ?`;
    return new Promise((resolve, reject) => {
      db.query(sql, [title, slug, content, categoryId, featuredImage, status, publishDate, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async delete(id) {
    const sql = 'DELETE FROM posts WHERE post_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static async search(keyword) {
    const sql = `SELECT p.*, u.name as author_name, c.name as category_name 
                 FROM posts p 
                 LEFT JOIN users u ON p.author_id = u.user_id 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 WHERE p.title LIKE ? OR p.content LIKE ? AND p.status = 'published'
                 ORDER BY p.publish_date DESC`;
    const searchTerm = `%${keyword}%`;
    return new Promise((resolve, reject) => {
      db.query(sql, [searchTerm, searchTerm], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async getByCategory(categoryId) {
    const sql = `SELECT p.*, u.name as author_name, c.name as category_name 
                 FROM posts p 
                 LEFT JOIN users u ON p.author_id = u.user_id 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 WHERE p.category_id = ? AND p.status = 'published'
                 ORDER BY p.publish_date DESC`;
    return new Promise((resolve, reject) => {
      db.query(sql, [categoryId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async addTags(postId, tagIds) {
    const sql = 'INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)';
    for (const tagId of tagIds) {
      await new Promise((resolve, reject) => {
        db.query(sql, [postId, tagId], (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });
    }
  }

  static async getTags(postId) {
    const sql = `SELECT t.* FROM tags t 
                 JOIN post_tags pt ON t.tag_id = pt.tag_id 
                 WHERE pt.post_id = ?`;
    return new Promise((resolve, reject) => {
      db.query(sql, [postId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }
}

module.exports = Post;

