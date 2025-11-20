import axios from "axios";

const api = axios.create({
  baseURL: "https://ticketbooking-vp37.onrender.com",
  withCredentials: false // we use JWT, not session cookies
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
