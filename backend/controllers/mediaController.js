const Media = require('../models/Media');
const path = require('path');
const fs = require('fs');

// Upload media
exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    const { title, alt_text } = req.body;
    const uploadedBy = req.user ? req.user.id : null;
    
    const result = await Media.create(
      req.file.originalname,
      req.file.path,
      req.file.mimetype,
      req.file.size,
      title || req.file.originalname,
      alt_text,
      uploadedBy
    );
    
    res.status(201).json({
      message: 'Media uploaded successfully',
      mediaId: result.insertId,
      file: {
        filename: req.file.originalname,
        filepath: req.file.path,
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });
  } catch (error) {
    console.error('Upload media error:', error);
    res.status(500).json({ message: 'Error uploading media' });
  }
};

// Get all media
exports.getAllMedia = async (req, res) => {
  try {
    const media = await Media.getAll();
    res.json(media);
  } catch (error) {
    console.error('Get all media error:', error);
    res.status(500).json({ message: 'Error getting media' });
  }
};

// Get media by ID
exports.getMediaById = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);
    
    if (!media) {
      return res.status(404).json({ message: 'Media not found' });
    }
    
    res.json(media);
  } catch (error) {
    console.error('Get media error:', error);
    res.status(500).json({ message: 'Error getting media' });
  }
};

// Update media
exports.updateMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, alt_text } = req.body;
    
    const result = await Media.update(id, title, alt_text);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Media not found' });
    }
    
    res.json({ message: 'Media updated successfully' });
  } catch (error) {
    console.error('Update media error:', error);
    res.status(500).json({ message: 'Error updating media' });
  }
};

// Delete media
exports.deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get media first to delete file
    const media = await Media.findById(id);
    
    if (!media) {
      return res.status(404).json({ message: 'Media not found' });
    }
    
    // Delete file from filesystem
    if (fs.existsSync(media.filepath)) {
      fs.unlinkSync(media.filepath);
    }
    
    const result = await Media.delete(id);
    
    res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('Delete media error:', error);
    res.status(500).json({ message: 'Error deleting media' });
  }
};

// Search media
exports.searchMedia = async (req, res) => {
  try {
    const { q } = req.query;
    
    const media = await Media.search(q);
    res.json(media);
  } catch (error) {
    console.error('Search media error:', error);
    res.status(500).json({ message: 'Error searching media' });
  }
};

// Serve media file
exports.getMediaFile = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);
    
    if (!media) {
      return res.status(404).json({ message: 'Media not found' });
    }
    
    res.sendFile(path.resolve(media.filepath));
  } catch (error) {
    console.error('Get media file error:', error);
    res.status(500).json({ message: 'Error getting media file' });
  }
};

