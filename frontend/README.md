# SICRA - Sistema de Control de Rescates

Angular + Node.js/Express + MongoDB.

- Web: https://sicra-web-u.netlify.app
- API: https://sicra-api.onrender.com/rescates

## Instalación local
1. Instalar Node.js y Git.
2. `git clone -b develop https://github.com/Jon069/S5_SO.git`
3. Terminal 1: `cd backend`, `npm install`, copiar `.env.example` como `.env`, completar `MONGODB_URI` y ejecutar `npm start`.
4. Terminal 2: `cd frontend`, `npm install`, `npm start`. Abrir http://localhost:4200

## Despliegue
- Base de datos: MongoDB Atlas.
- Backend: Render, carpeta `backend`, variables `MONGODB_URI` y `CORS_ORIGIN`.
- Frontend: `npm run build` en `frontend` y publicar `dist/frontend/browser` en Netlify.
