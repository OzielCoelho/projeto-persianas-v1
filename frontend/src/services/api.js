import axios from "axios";

// Usar URL absoluta do backend em desenvolvimento para evitar problemas de proxy/CORS
const base = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';
const api = axios.create({ baseURL: base, timeout: 10000 });

// interceptar requests e incluir token se presente
api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) config.headers['Authorization'] = `Bearer ${token}`;
	return config;
});

export default api;
