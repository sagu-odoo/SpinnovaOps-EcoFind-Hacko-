import axios from 'axios';
import { User, Product, Order } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable cookies for session-based auth
});

// Auth API
export const authAPI = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  
  register: (email: string, password: string, username: string, role: string, phone?: string, address?: string) => 
    api.post('/auth/register', { email, password, username, role, phone, address }),
  
  verifyEmail: (email: string, otp: string) =>
    api.post('/auth/verify-email', { email, otp }),
  
  resendOTP: (email: string) =>
    api.post('/auth/resend-otp', { email }),
  
  logout: () => api.post('/auth/logout'),
  
  getProfile: () => api.get('/auth/profile'),
  
  updateProfile: (data: Partial<User>) => api.put('/auth/profile', data),
};

// Products API
export const productsAPI = {
  getAll: (filters?: Record<string, any>) => 
    api.get('/products', { params: filters }),
  
  getById: (id: string) => api.get(`/products/${id}`),
  
  create: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => 
    api.post('/products', product),
  
  update: (id: string, product: Partial<Product>) => 
    api.put(`/products/${id}`, product),
  
  delete: (id: string) => api.delete(`/products/${id}`),
  
  getMyListings: () => api.get('/products/my-listings'),
  
  search: (query: string) => api.get(`/products/search?q=${query}`),
  
  aiSearch: (query: string) => api.post('/products/ai-search', { query }),
};

// Orders API
export const ordersAPI = {
  create: (items: any[], total: number) => 
    api.post('/orders', { items, total }),
  
  getMyOrders: () => api.get('/orders/my-orders'),
  
  getById: (id: string) => api.get(`/orders/${id}`),
};

export default api;