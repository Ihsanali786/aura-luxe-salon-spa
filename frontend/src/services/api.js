import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('aura_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  getMe: () => API.get('/auth/me')
};

export const serviceAPI = {
  getAll: () => API.get('/services'),
  create: (data) => API.post('/services', data),
  update: (id, data) => API.put(`/services/${id}`, data),
  delete: (id) => API.delete(`/services/${id}`)
};

export const appointmentAPI = {
  create: (data) => API.post('/appointments', data),
  getAll: () => API.get('/appointments'),
  updateStatus: (id, status) => API.put(`/appointments/${id}/status`, { status })
};

export const configAPI = {
  get: () => API.get('/config'),
  update: (data) => API.put('/config', data),
  getPresets: () => API.get('/config/presets')
};

export const adminAPI = {
  getAnalytics: () => API.get('/admin/analytics'),
  sendEmail: (data) => API.post('/admin/email', data)
};

export const contentAPI = {
  getExperts: () => API.get('/content/experts'),
  getGallery: () => API.get('/content/gallery'),
  getBlogs: () => API.get('/content/blogs'),
  getTestimonials: () => API.get('/content/testimonials'),
  getFaqs: () => API.get('/content/faqs'),
  getMemberships: () => API.get('/content/memberships')
};

export default API;
