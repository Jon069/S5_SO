// Dirección de la API. Al publicar en Render, cambiar la segunda URL.
export const API_URL =
  location.hostname === 'localhost'
    ? 'http://localhost:3000/rescates'
    : 'https://sicra-api.onrender.com/rescates';
