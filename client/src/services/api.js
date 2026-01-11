import axios from 'axios';

// Use relative path to leverage Vite proxy
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
