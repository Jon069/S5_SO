require('dotenv').config();
const conectarDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 3000;

conectarDB()
  .then(() => app.listen(PORT, () => console.log(`API disponible en http://localhost:${PORT}/rescates`)))
  .catch((error) => {
    console.error('No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  });
