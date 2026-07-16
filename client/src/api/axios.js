// api/axios.js -- Backend kooda API calls panna oru central axios instance
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Ovvoru request kooda login token-a automatic-a attach pannum
api.interceptors.request.use((config) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  if (userInfo?.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return config;
});

export default api;
