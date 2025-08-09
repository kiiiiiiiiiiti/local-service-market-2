import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://your-api-domain.com/api' 
    : '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
};

// Providers API
export const providersAPI = {
  getAll: (params = {}) => api.get('/providers', { params }),
  getFeatured: () => api.get('/providers/featured'),
  getById: (id) => api.get(`/providers/${id}`),
  getServices: (id) => api.get(`/providers/${id}/services`),
  getCategories: () => api.get('/providers/categories'),
};

// Services API
export const servicesAPI = {
  getAll: (params = {}) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
  create: (serviceData) => api.post('/services', serviceData),
  update: (id, serviceData) => api.put(`/services/${id}`, serviceData),
  delete: (id) => api.delete(`/services/${id}`),
  getMyServices: () => api.get('/services/provider/my-services'),
};

// Bookings API
export const bookingsAPI = {
  create: (bookingData) => api.post('/bookings', bookingData),
  getAll: (params = {}) => api.get('/bookings', { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, statusData) => api.put(`/bookings/${id}/status`, statusData),
  addReview: (id, reviewData) => api.post(`/bookings/${id}/review`, reviewData),
};

// Messages API
export const messagesAPI = {
  send: (messageData) => api.post('/messages', messageData),
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (userId, params = {}) => api.get(`/messages/${userId}`, { params }),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
  getUnreadCount: () => api.get('/messages/unread/count'),
  delete: (messageId) => api.delete(`/messages/${messageId}`),
};

export default api;
