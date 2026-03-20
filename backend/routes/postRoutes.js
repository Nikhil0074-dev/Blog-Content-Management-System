const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { verifyToken, requireAuthor, optionalAuth } = require('../middleware/authMiddleware');

// Public routes
router.get('/', optionalAuth, postController.getAllPosts);
router.get('/search', postController.searchPosts);
router.get('/categories', postController.getCategories);
router.get('/tags', postController.getTags);
router.get('/slug/:slug', postController.getPostBySlug);

// Protected routes
router.post('/', verifyToken, requireAuthor, postController.createPost);
router.get('/:id', optionalAuth, postController.getPostById);
router.put('/:id', verifyToken, requireAuthor, postController.updatePost);
router.delete('/:id', verifyToken, requireAuthor, postController.deletePost);

module.exports = router;

