import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // የ Backend አድራሻህ (ለምሳሌ port 5000 ከሆነ)
    withCredentials: true, // Cookies ወይም Sessions ለመላክ (ለ Auth አስፈላጊ ነው)
});

// የ Token ካለ በየሪኩዌስቱ እንዲላክ ለማድረግ (Interceptor)
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;