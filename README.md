# Directorio Laguna - Backend (Mini A)

API REST de negocio de la comarca Lagunera.
Stack: Node.js + Express + MongoDB + Mongoose

## Como correr en local

1. Copia .env.example a .env y pega ti MONGODB_URI
2. npm install
3. npm run dev
4. Abre localhost:3000

## Endpoints

GET | /api/health | Esta viva la API? | 200
GET | /api/negocios | Listar | 200
GET | /api/negocios/:id | Detalle | 200, 404
POST | /api/negocios | Crear | 201, 400
PUT | /api/negocios | Actualizar | 200, 400, 404
DELETE | /api/negocios/:id | Eliminar | 200, 404

### Query params en GET /api/negocio

- 'municipio'-  Torreon | Gomez Palacio | Lerdo | Matamoros | ..
- 'giro'- texto (busqueda flexible)
- 'activo' - true | false (opcional)

### Ejemplo de body (POST/PUT)

{
    "nombre": "Cafe Laguna",
    "giro": "Cafeteria",
    "municipio": 8711111111
    "descripciones": "Cafe de especialidad",
    äctivo": true
}

## Variables de entorno

Ver '.env.example'. Nunca subas '.env' al repositorio