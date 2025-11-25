import axios from 'axios';
const API = axios.create({ baseURL: 'http://127.0.0.1:5000/api' });
API.attachToken = (token) => { API.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : ''; }
export default API;
