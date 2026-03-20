const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const mediaController = require('../controllers/mediaController');
const { verifyToken, requireAuthor } = require('../middleware/authMiddleware');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!require('fs').existsSync(uploadDir)) {
      require('fs').mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = uuidv4() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|mp4|webm/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Allowed: jpeg, jpg, png, gif, pdf, mp4, webm'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter
});

// Public routes
router.get('/', mediaController.getAllMedia);
router.get('/search', mediaController.searchMedia);
router.get('/:id', mediaController.getMediaById);
router.get('/:id/file', mediaController.getMediaFile);

// Protected routes
router.post('/', verifyToken, requireAuthor, upload.single('file'), mediaController.uploadMedia);
router.put('/:id', verifyToken, requireAuthor, mediaController.updateMedia);
router.delete('/:id', verifyToken, requireAuthor, mediaController.deleteMedia);

module.exports = router;

