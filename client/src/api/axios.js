// api/axios.js -- Backend kooda API calls panna central axios instance
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL 
    ? (import.meta.env.VITE_API_URL.endsWith("/") ? import.meta.env.VITE_API_URL : `${import.meta.env.VITE_API_URL}/`) 
    : "https://shopeasy-ai-ecommerce-k5u7.onrender.com/api/",
});

// Login token automatic-a attach pannum
api.interceptors.request.use((config) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (userInfo?.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }

  return config;
});

export default api;