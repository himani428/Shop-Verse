import axios from 'axios';
const BASE = 'https://dummyjson.com';
const api  = axios.create({ baseURL: BASE, timeout: 12000 });

export const authAPI = {
  login:  (username, password) =>
    api.post('/auth/login', { username, password, expiresInMins: 60 }).then(r => r.data),
  signup: (data) =>
    api.post('/users/add', data).then(r => r.data),
};

export const productsAPI = {
  getAll:  (limit = 10, skip = 0)       => api.get(`/products?limit=${limit}&skip=${skip}`).then(r => r.data),
  search:  (q, limit = 10, skip = 0)    => api.get(`/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`).then(r => r.data),
};
