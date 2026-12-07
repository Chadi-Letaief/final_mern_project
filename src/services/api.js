import axios from 'axios';
import { store } from '../redux/store';

const api = axios.create({
  baseURL : import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// ETAPE 2 : Intercepteur execute automatiquement avant chaque requete HTTP
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // Indispensable : retourne la configuration modifiee a Axios
});

export default api;