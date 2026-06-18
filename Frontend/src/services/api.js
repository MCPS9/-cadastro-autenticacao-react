import axios from "axios";

// URL base da API. Em produção, defina VITE_API_URL nas variáveis de
// ambiente da plataforma de deploy (ex: Vercel/Netlify).
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
