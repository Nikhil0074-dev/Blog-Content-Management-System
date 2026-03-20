const Comment = require('../models/Comment');
const db = require('../config/database');

// Create new comment
exports.createComment = async (req, res) => {
  try {
    const { post_id, user_name, user_email, comment_text, parent_comment_id } = req.body;
    const userId = req.user ? req.user.id : null;
    
    const result = await Comment.create(post_id, userId, user_name, user_email, comment_text, parent_comment_id);
    
    res.status(201).json({
      message: 'Comment added successfully',
      commentId: result.insertId
    });
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ message: 'Error creating comment' });
  }
};

// Get comments by post
exports.getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { status } = req.query;
    
    const comments = await Comment.getByPost(postId, status || 'approved');
    
    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Error getting comments' });
  }
};

// Get all comments (admin)
exports.getAllComments = async (req, res) => {
  try {
    const { status } = req.query;
    
    const comments = await Comment.getAll(status);
    
    res.json(comments);
  } catch (error) {
    console.error('Get all comments error:', error);
    res.status(500).json({ message: 'Error getting comments' });
  }
};

// Update comment
exports.updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment_text, status } = req.body;
    
    const result = await Comment.update(id, comment_text, status);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Comment not found' });
    }
    
    res.json({ message: 'Comment updated successfully' });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({ message: 'Error updating comment' });
  }
};

// Update comment status (approve/spam)
exports.updateCommentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const result = await Comment.updateStatus(id, status);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Comment not found' });
    }
    
    res.json({ message: 'Comment status updated successfully' });
  } catch (error) {
    console.error('Update comment status error:', error);
    res.status(500).json({ message: 'Error updating comment status' });
  }
};

// Delete comment
exports.deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await Comment.delete(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Comment not found' });
    }
    
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Error deleting comment' });
  }
};

// Get comment replies
exports.getReplies = async (req, res) => {
  try {
    const { commentId } = req.params;
    
    const replies = await Comment.getReplies(commentId);
    
    res.json(replies);
  } catch (error) {
    console.error('Get replies error:', error);
    res.status(500).json({ message: 'Error getting replies' });
  }
};

