import axios from "axios";
import { store } from "../redux/store";
import { logout } from "../redux/authSlice";

// Instance Axios : l'adresse de l'API n'est écrite qu'une seule fois
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// Intercepteur de requête : ajoute le token à chaque appel
api.interceptors.request.use((config) => {
  const token = store.getState().auth.user?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur de réponse : si le token est refusé (401), on déconnecte
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

export default api;