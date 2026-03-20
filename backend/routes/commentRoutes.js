const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { verifyToken, requireAdmin, optionalAuth } = require('../middleware/authMiddleware');

// Public routes
router.get('/post/:postId', optionalAuth, commentController.getCommentsByPost);
router.get('/replies/:commentId', commentController.getReplies);

// Protected routes (admin)
router.get('/', verifyToken, requireAdmin, commentController.getAllComments);
router.put('/:id', verifyToken, requireAuthorOrAdmin, commentController.updateComment);
router.put('/:id/status', verifyToken, requireAdmin, commentController.updateCommentStatus);
router.delete('/:id', verifyToken, requireAdmin, commentController.deleteComment);

// Anyone can create comment (visitor or logged in)
router.post('/', commentController.createComment);

// Helper middleware for author or admin
const requireAuthorOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'author')) {
    next();
  } else {
    return res.status(403).json({ message: 'Author access required' });
  }
};

module.exports = router;

