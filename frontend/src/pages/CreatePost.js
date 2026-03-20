import React, { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import userService from '../services/userService';
import postService from '../services/postService';
import RichTextEditor from '../components/RichTextEditor';

const CreatePost = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category_id: '',
    featured_image: '',
    status: 'draft',
    publish_date: ''
  });

  useEffect(() => {
    const currentUser = userService.getStoredUser();
    if (!currentUser) {
      return;
    }
    setUser(currentUser);
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await postService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleContentChange = (content) => {
    setFormData({
      ...formData,
      content
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await postService.createPost(formData);
      navigate('/dashboard');
    } catch (error) {
      alert('Error creating post');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!userService.isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1><i className="fas fa-plus-circle me-2"></i>Create New Post</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-8">
            <div className="card mb-4">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Post Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter post title..."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Content</label>
                  <RichTextEditor
                    value={formData.content}
                    onChange={handleContentChange}
                    placeholder="Write your blog post content here..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0"><i className="fas fa-cog me-2"></i>Post Settings</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="category_id" className="form-label">Category</label>
                  <select
                    className="form-select"
                    id="category_id"
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.category_id} value={cat.category_id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="featured_image" className="form-label">Featured Image URL</label>
                  <input
                    type="url"
                    className="form-control"
                    id="featured_image"
                    name="featured_image"
                    value={formData.featured_image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.featured_image && (
                    <img
                      src={formData.featured_image}
                      alt="Preview"
                      className="img-thumbnail mt-2"
                      style={{ maxHeight: '150px' }}
                    />
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="status" className="form-label">Status</label>
                  <select
                    className="form-select"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>

                {formData.status === 'scheduled' && (
                  <div className="mb-3">
                    <label htmlFor="publish_date" className="form-label">Publish Date</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      id="publish_date"
                      name="publish_date"
                      value={formData.publish_date}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Creating...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save me-2"></i>Create Post
                  </>
                )}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;

