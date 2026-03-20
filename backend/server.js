const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');
const https = require('https');
const fs = require('fs');

require('dotenv').config();

const app = express();

// Import routes
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const mediaRoutes = require('./routes/mediaRoutes');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use(express.static(path.join(__dirname, '../frontend/build')));

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/media', mediaRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Blog CMS API is running' });
});

// Serve React app for any other route (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
const HTTPS_PORT = process.env.HTTPS_PORT || 5443;

// Check for SSL certificates
const httpsOptions = {
  key: fs.existsSync('./ssl/private.key') ? fs.readFileSync('./ssl/private.key') : null,
  cert: fs.existsSync('./ssl/certificate.crt') ? fs.readFileSync('./ssl/certificate.crt') : null,
  ca: fs.existsSync('./ssl/ca_bundle.crt') ? fs.readFileSync('./ssl/ca_bundle.crt') : null
};

// Start HTTP server
const httpServer = http.createServer(app);
httpServer.listen(PORT, () => {
  console.log(`Server running on HTTP port ${PORT}`);
});

// Start HTTPS server if certificates exist
if (httpsOptions.key && httpsOptions.cert) {
  const httpsServer = https.createServer(httpsOptions, app);
  httpsServer.listen(HTTPS_PORT, () => {
    console.log(`Server running on HTTPS port ${HTTPS_PORT}`);
  });
} else {
  console.log('SSL certificates not found. HTTPS not enabled.');
  console.log('To enable HTTPS, place your SSL certificate files in the ssl/ folder:');
  console.log('  - private.key');
  console.log('  - certificate.crt');
  console.log('  - ca_bundle.crt');
}

module.exports = app;

