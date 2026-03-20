import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import postService from '../services/postService';
import userService from '../services/userService';
import api from '../services/api';

const BlogPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentForm, setCommentForm] = useState({
    user_name: '',
    user_email: '',
    comment_text: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const user = userService.getStoredUser();

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const postData = await postService.getPostBySlug(slug);
      setPost(postData);
      
      // Fetch comments
      const commentsData = await api.get(`/comments/post/${postData.post_id}`);
      setComments(commentsData.data);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentChange = (e) => {
    setCommentForm({
      ...commentForm,
      [e.target.name]: e.target.value
    });
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/comments', {
        post_id: post.post_id,
        ...commentForm
      });
      
      setCommentForm({ user_name: '', user_email: '', comment_text: '' });
      fetchPost(); // Refresh comments
      alert('Comment submitted successfully! It will be visible after moderation.');
    } catch (error) {
      alert('Error submitting comment');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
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

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <h2>Post not found</h2>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Post Header */}
      <article>
        {post.featured_image && (
          <img
            src={post.featured_image}
            alt={post.title}
            className="img-fluid rounded mb-4"
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
          />
        )}
        
        <h1 className="mb-3">{post.title}</h1>
        
        <div className="text-muted mb-4">
          <span className="me-3">
            <i className="fas fa-user me-1"></i>By {post.author_name}
          </span>
          <span className="me-3">
            <i className="fas fa-calendar me-1"></i>{formatDate(post.publish_date || post.created_at)}
          </span>
          {post.category_name && (
            <span className="badge bg-primary me-2">
              <i className="fas fa-folder me-1"></i>{post.category_name}
            </span>
          )}
        </div>

        {/* Post Content */}
        <div 
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{ lineHeight: '1.8', fontSize: '1.1rem' }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-4">
            <h5>Tags:</h5>
            {post.tags.map((tag) => (
              <span key={tag.tag_id} className="badge bg-secondary me-2">
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Share Buttons */}
        <div className="mt-4">
          <h5>Share this post:</h5>
          <button className="btn btn-primary me-2">
            <i className="fab fa-facebook me-1"></i>Facebook
          </button>
          <button className="btn btn-info me-2">
            <i className="fab fa-twitter me-1"></i>Twitter
          </button>
          <button className="btn btn-primary">
            <i className="fab fa-linkedin me-1"></i>LinkedIn
          </button>
        </div>
      </article>

      <hr className="my-5" />

      {/* Comments Section */}
      <section>
        <h3 className="mb-4">
          <i className="fas fa-comments me-2"></i>Comments ({comments.length})
        </h3>

        {/* Comment Form */}
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Leave a Comment</h5>
            <form onSubmit={handleCommentSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="user_name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="user_name"
                    name="user_name"
                    value={user ? user.name : commentForm.user_name}
                    onChange={handleCommentChange}
                    required
                    placeholder="Your name"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="user_email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="user_email"
                    name="user_email"
                    value={user ? user.email : commentForm.user_email}
                    onChange={handleCommentChange}
                    required
                    placeholder="Your email"
                  />
                </div>
              </div>
              <div className="mb-3">
                <label htmlFor="comment_text" className="form-label">Comment</label>
                <textarea
                  className="form-control"
                  id="comment_text"
                  name="comment_text"
                  value={commentForm.comment_text}
                  onChange={handleCommentChange}
                  rows="4"
                  required
                  placeholder="Write your comment..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane me-2"></i>Submit Comment
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Comments List */}
        {comments.length === 0 ? (
          <div className="alert alert-info">
            <i className="fas fa-info-circle me-2"></i>
            No comments yet. Be the first to comment!
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.comment_id} className="card mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <h6 className="card-subtitle mb-2 text-muted">
                    <i className="fas fa-user me-1"></i>{comment.user_name}
                  </h6>
                  <small className="text-muted">{formatDate(comment.created_at)}</small>
                </div>
                <p className="card-text">{comment.comment_text}</p>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default BlogPage;

