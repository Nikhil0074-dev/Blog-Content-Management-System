# Blog CMS - Content Management System

A powerful Content Management System (CMS) for creating and managing blog posts with a drag-and-drop page builder and rich text editor.

## Features

- **User Authentication**: Register, login, role-based access control (Admin, Author, Visitor)
- **Drag-and-Drop Page Builder**: Visual page editor with various components
- **Rich Text Editor**: Create blog posts with formatting, images, videos
- **Media Management**: Upload and manage images, videos, PDFs
- **Blog Publishing**: Publish immediately, schedule posts, or save as draft
- **Comment System**: Visitors can comment on posts
- **Search & Navigation**: Search posts by keywords, categories, tags
- **HTTP/HTTPS Support**: Secure browsing with SSL certificate support

## Tech Stack

### Frontend
- React.js
- React Router
- React Quill (Rich Text Editor)
- Bootstrap 5
- Font Awesome

### Backend
- Node.js
- Express.js
- MySQL Database
- JWT Authentication
- Multer (File Upload)

## Getting Started

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)

### Installation

1. **Clone the repository**
   ```bash
   cd blog-cms
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Database**
   - Create a MySQL database named `blog_cms`
   - Import the schema: `mysql -u root -p blog_cms < database/schema.sql`
   - Update `.env` file with your database credentials

4. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   ```

5. **Run the Application**

   Development mode (separate terminals):
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start
   
   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

   Production mode:
   ```bash
   # Build frontend
   cd frontend
   npm run build
   
   # Start server (serves both API and frontend)
   cd backend
   npm start
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Default Admin Credentials
- Email: admin@blogcms.com
- Password: admin123

## Project Structure

```
blog-cms/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   ├── middleware/    # Auth middleware
│   ├── server.js      # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/     # Page components
│   │   ├── services/  # API services
│   │   ├── App.js     # Main app component
│   │   └── index.js   # Entry point
│   └── package.json
├── database/
│   └── schema.sql     # Database schema
└── README.md
```

## API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login
- `GET /api/users/me` - Get current user (protected)
- `GET /api/users` - Get all users (admin)

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/slug/:slug` - Get post by slug
- `POST /api/posts` - Create post (author+)
- `PUT /api/posts/:id` - Update post (author+)
- `DELETE /api/posts/:id` - Delete post (author+)

### Comments
- `GET /api/comments/post/:postId` - Get comments by post
- `POST /api/comments` - Add comment

### Media
- `GET /api/media` - Get all media
- `POST /api/media` - Upload media (author+)

## SSL/HTTPS Setup

To enable HTTPS:

1. Place SSL certificate files in `backend/ssl/`:
   - `private.key`
   - `certificate.crt`
   - `ca_bundle.crt`

2. The server will automatically detect and enable HTTPS
