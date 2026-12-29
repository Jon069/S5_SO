# SICRA - API REST

Node.js, Express y MongoDB (Mongoose).

## Ejecución

1. Instalar Node.js 20 o superior.
2. `cd backend` y `npm install`
3. Copiar `.env.example` como `.env` y colocar la cadena de conexión en `MONGODB_URI`.
4. `npm start`

## Endpoints

| Método | Ruta | Acción |
|---|---|---|
| GET | /rescates | Listar casos |
| GET | /rescates/:id | Buscar un caso |
| POST | /rescates | Registrar un caso |
| PUT | /rescates/:id | Actualizar un caso |
| DELETE | /rescates/:id | Eliminar un caso |

## Ejemplo para POST

```json
{
  "titulo": "Perro herido en la vía",
  "descripcion": "Tiene una lesión en la pata trasera",
  "categoria": "Perro",
  "urgencia": "Alta",
  "ubicacion": "Av. Principal"
}
```

## Variables de entorno

Crear un archivo `.env` a partir de `.env.example`:

| Variable | Descripción | Ejemplo |
|---|---|---|
| PORT | Puerto del servidor | 3000 |
| MONGODB_URI | Cadena de conexión a MongoDB | mongodb+srv://USUARIO:CLAVE@cluster.mongodb.net/sicra |
| CORS_ORIGIN | Dirección del frontend permitida | http://localhost:4200 |
