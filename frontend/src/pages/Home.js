import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import postService from '../services/postService';
import api from '../services/api';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search');

  useEffect(() => {
    fetchData();
  }, [searchTerm]);

  const fetchData = async () => {
    try {
      setLoading(true);
      let postsData;
      
      if (searchTerm) {
        postsData = await postService.searchPosts(searchTerm);
      } else {
        postsData = await postService.getAllPosts('published');
      }
      
      setPosts(postsData);
      
      // Fetch categories
      const categoriesData = await postService.getCategories();
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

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
      {/* Hero Section */}
      <div className="jumbotron bg-light p-5 rounded mb-4">
        <h1 className="display-4">Welcome to Blog CMS</h1>
        <p className="lead">A powerful content management system for creating and managing your blog.</p>
        <hr className="my-4" />
        <p>Create stunning blog posts with our drag-and-drop builder and rich text editor.</p>
        <Link className="btn btn-primary btn-lg" to="/register">
          Get Started <i className="fas fa-arrow-right ms-2"></i>
        </Link>
      </div>

      <div className="row">
        {/* Main Content */}
        <div className="col-lg-8">
          <h2 className="mb-4">
            {searchTerm ? `Search Results for "${searchTerm}"` : 'Latest Posts'}
          </h2>
          
          {posts.length === 0 ? (
            <div className="alert alert-info">
              <i className="fas fa-info-circle me-2"></i>
              {searchTerm ? 'No posts found matching your search.' : 'No posts available yet.'}
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.post_id} className="card mb-4">
                {post.featured_image && (
                  <img
                    src={post.featured_image}
                    className="card-img-top"
                    alt={post.title}
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h3 className="card-title">
                    <Link to={`/blog/${post.slug}`} className="text-decoration-none text-dark">
                      {post.title}
                    </Link>
                  </h3>
                  <div className="text-muted mb-3">
                    <span className="me-3">
                      <i className="fas fa-user me-1"></i>{post.author_name}
                    </span>
                    <span className="me-3">
                      <i className="fas fa-calendar me-1"></i>{formatDate(post.publish_date || post.created_at)}
                    </span>
                    {post.category_name && (
                      <span className="badge bg-secondary me-2">
                        <i className="fas fa-folder me-1"></i>{post.category_name}
                      </span>
                    )}
                  </div>
                  <p className="card-text">
                    {post.excerpt || stripHtml(post.content).substring(0, 200)}...
                  </p>
                  <Link to={`/blog/${post.slug}`} className="btn btn-primary">
                    Read More <i className="fas fa-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          {/* Categories */}
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0"><i className="fas fa-folder me-2"></i>Categories</h5>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                {categories.map((category) => (
                  <li key={category.category_id} className="mb-2">
                    <Link to={`/?category=${category.category_id}`} className="text-decoration-none">
                      <i className="fas fa-angle-right me-2"></i>{category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* About */}
          <div className="card">
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0"><i className="fas fa-info-circle me-2"></i>About</h5>
            </div>
            <div className="card-body">
              <p className="card-text">
                Blog CMS is a powerful and user-friendly content management system that allows you to create, manage, and publish blog content with ease.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

