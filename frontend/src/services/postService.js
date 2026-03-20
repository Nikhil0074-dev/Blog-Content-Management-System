import api from './api';

export const postService = {
  getAllPosts: async (status = 'published') => {
    const response = await api.get(`/posts?status=${status}`);
    return response.data;
  },

  getPostById: async (id) => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  getPostBySlug: async (slug) => {
    const response = await api.get(`/posts/slug/${slug}`);
    return response.data;
  },

  createPost: async (postData) => {
    const response = await api.post('/posts', postData);
    return response.data;
  },

  updatePost: async (id, postData) => {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  },

  deletePost: async (id) => {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  },

  searchPosts: async (keyword) => {
    const response = await api.get(`/posts/search?q=${keyword}`);
    return response.data;
  },

  getPostsByCategory: async (categoryId) => {
    const response = await api.get(`/posts/search?category_id=${categoryId}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/posts/categories');
    return response.data;
  },

  getTags: async () => {
    const response = await api.get('/posts/tags');
    return response.data;
  },

  getMyPosts: async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const response = await api.get(`/posts?author_id=${user?.id}`);
    return response.data;
  }
};

export default postService;

