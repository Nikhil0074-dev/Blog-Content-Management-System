import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import userService from '../services/userService';
import postService from '../services/postService';
import api from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = userService.getStoredUser();
    if (!currentUser) {
      return;
    }
    setUser(currentUser);
    fetchDashboardData(currentUser);
  }, []);

  const fetchDashboardData = async (currentUser) => {
    try {
      setLoading(true);
      
      // Fetch user's posts
      let postsData;
      if (currentUser.role === 'admin') {
        postsData = await postService.getAllPosts('');
      } else {
        postsData = await postService.getMyPosts();
      }
      
      setPosts(postsData || []);
      
      // Calculate stats
      const published = postsData?.filter(p => p.status === 'published').length || 0;
      const draft = postsData?.filter(p => p.status === 'draft').length || 0;
      
      setStats({
        totalPosts: postsData?.length || 0,
        publishedPosts: published,
        draftPosts: draft
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }
    
    try {
      await postService.deletePost(postId);
      setPosts(posts.filter(p => p.post_id !== postId));
      setStats({
        ...stats,
        totalPosts: stats.totalPosts - 1,
        publishedPosts: stats.publishedPosts - 1
      });
    } catch (error) {
      alert('Error deleting post');
    }
  };

  if (!userService.isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <i className="fas fa-tachometer-alt me-2"></i>Dashboard
        </h1>
        <div>
          <Link to="/create-post" className="btn btn-primary me-2">
            <i className="fas fa-plus me-2"></i>New Post
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn btn-secondary">
              <i className="fas fa-cog me-2"></i>Admin Panel
            </Link>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-file-alt me-2"></i>Total Posts
              </h5>
              <h2 className="mb-0">{stats.totalPosts}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-check-circle me-2"></i>Published
              </h5>
              <h2 className="mb-0">{stats.publishedPosts}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-warning text-dark">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-edit me-2"></i>Drafts
              </h5>
              <h2 className="mb-0">{stats.draftPosts}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4 className="mb-0"><i className="fas fa-list me-2"></i>Your Posts</h4>
        </div>
        <div className="card-body">
          {posts.length === 0 ? (
            <div className="text-center py-4">
              <i className="fas fa-file-alt fa-3x text-muted mb-3"></i>
              <p className="text-muted">You haven't created any posts yet.</p>
              <Link to="/create-post" className="btn btn-primary">
                <i className="fas fa-plus me-2"></i>Create Your First Post
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.post_id}>
                      <td>
                        <Link to={`/blog/${post.slug}`} target="_blank" className="text-decoration-none">
                          {post.title}
                        </Link>
                      </td>
                      <td>
                        <span className={`badge ${post.status === 'published' ? 'bg-success' : 'bg-warning'}`}>
                          {post.status}
                        </span>
                      </td>
                      <td>{post.category_name || 'Uncategorized'}</td>
                      <td>{new Date(post.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/edit-post/${post.post_id}`} className="btn btn-sm btn-primary me-1">
                          <i className="fas fa-edit"></i>
                        </Link>
                        <Link to={`/blog/${post.slug}`} target="_blank" className="btn btn-sm btn-info me-1">
                          <i className="fas fa-eye"></i>
                        </Link>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeletePost(post.post_id)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0"><i className="fas fa-bolt me-2"></i>Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/create-post" className="btn btn-outline-primary">
                  <i className="fas fa-plus me-2"></i>Create New Post
                </Link>
                <Link to="/" className="btn btn-outline-secondary">
                  <i className="fas fa-home me-2"></i>View Blog
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0"><i className="fas fa-user me-2"></i>Your Profile</h5>
            </div>
            <div className="card-body">
              <p><strong>Name:</strong> {user?.name}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Role:</strong> <span className="badge bg-primary">{user?.role}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

