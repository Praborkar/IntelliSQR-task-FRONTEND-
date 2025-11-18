import axios, { AxiosHeaders } from "axios";

const base = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

const api = axios.create({
  baseURL: base,
  headers: new AxiosHeaders({
    "Content-Type": "application/json",
  }),
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");

  if (token) {
    // Ensure headers is always AxiosHeaders
    const h = cfg.headers instanceof AxiosHeaders ? cfg.headers : new AxiosHeaders(cfg.headers);
    h.set("Authorization", `Bearer ${token}`);
    cfg.headers = h;
  }

  return cfg;
});

export default api;
