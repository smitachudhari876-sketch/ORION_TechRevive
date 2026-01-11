import axios from 'axios';

// Create Axios instance with base URL
// Use relative path '/api' which Vite proxies to localhost:5000
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
