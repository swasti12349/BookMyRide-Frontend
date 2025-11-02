import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  
  
  const publicUrls = ["/api/v1/auth/login", "/api/v1/auth/register"];

  if (!publicUrls.some(url => config.url.includes(url)) && token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


export default api;
