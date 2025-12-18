import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Env var ideally
});

// Add Token to headers
API.interceptors.request.use((req) => {
    if (localStorage.getItem('token')) {
        req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    }
    return req;
});

export default API;
