const Post = require('../models/Post');
const db = require('../config/database');

// Helper to generate slug from title
const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

// Create new post
exports.createPost = async (req, res) => {
  try {
    const { title, content, category_id, featured_image, status, publish_date, tags } = req.body;
    const slug = generateSlug(title);
    const authorId = req.user.id;
    
    let publishDate = publish_date;
    if (status === 'published' && !publishDate) {
      publishDate = new Date();
    }
    
    const result = await Post.create(title, slug, content, authorId, category_id, featured_image, status, publishDate);
    
    // Add tags if provided
    if (tags && tags.length > 0) {
      await Post.addTags(result.insertId, tags);
    }
    
    res.status(201).json({
      message: 'Post created successfully',
      postId: result.insertId,
      slug
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Error creating post' });
  }
};

// Get all posts
exports.getAllPosts = async (req, res) => {
  try {
    const { status, author_id } = req.query;
    
    let posts;
    if (author_id) {
      posts = await Post.getByAuthor(author_id);
    } else {
      posts = await Post.getAll(status);
    }
    
    res.json(posts);
  } catch (error) {
    console.error('Get all posts error:', error);
    res.status(500).json({ message: 'Error getting posts' });
  }
};

// Get post by ID
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    // Get tags
    const tags = await Post.getTags(id);
    
    res.json({ ...post, tags });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ message: 'Error getting post' });
  }
};

// Get post by slug
exports.getPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const post = await Post.findBySlug(slug);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    // Get tags
    const tags = await Post.getTags(post.post_id);
    
    res.json({ ...post, tags });
  } catch (error) {
    console.error('Get post by slug error:', error);
    res.status(500).json({ message: 'Error getting post' });
  }
};

// Update post
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category_id, featured_image, status, publish_date, tags } = req.body;
    
    const slug = generateSlug(title);
    let publishDate = publish_date;
    if (status === 'published' && !publishDate) {
      publishDate = new Date();
    }
    
    const result = await Post.update(id, {
      title,
      slug,
      content,
      categoryId: category_id,
      featuredImage: featured_image,
      status,
      publishDate
    });
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json({ message: 'Post updated successfully', slug });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ message: 'Error updating post' });
  }
};

// Delete post
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await Post.delete(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Error deleting post' });
  }
};

// Search posts
exports.searchPosts = async (req, res) => {
  try {
    const { q, category_id } = req.query;
    
    let posts;
    if (category_id) {
      posts = await Post.getByCategory(category_id);
    } else if (q) {
      posts = await Post.search(q);
    } else {
      posts = await Post.getAll();
    }
    
    res.json(posts);
  } catch (error) {
    console.error('Search posts error:', error);
    res.status(500).json({ message: 'Error searching posts' });
  }
};

// Get categories
exports.getCategories = async (req, res) => {
  try {
    const sql = 'SELECT * FROM categories ORDER BY name';
    db.query(sql, (err, results) => {
      if (err) {
        console.error('Get categories error:', err);
        return res.status(500).json({ message: 'Error getting categories' });
      }
      res.json(results);
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Error getting categories' });
  }
};

// Get tags
exports.getTags = async (req, res) => {
  try {
    const sql = 'SELECT * FROM tags ORDER BY name';
    db.query(sql, (err, results) => {
      if (err) {
        console.error('Get tags error:', err);
        return res.status(500).json({ message: 'Error getting tags' });
      }
      res.json(results);
    });
  } catch (error) {
    console.error('Get tags error:', error);
    res.status(500).json({ message: 'Error getting tags' });
  }
};

