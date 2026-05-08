# Series Tracker — Backend

API REST construida con Node.js, Express y PostgreSQL. Sirve datos en JSON para el cliente de Series Tracker.

## Stack
- Node.js + Express
- PostgreSQL
- Docker + Docker Compose

## Correr en local

1. Clona el repositorio
2. Crea un archivo `.env` en la raíz con estas variables:

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=seriestracker
PORT=3000

3. Levanta todo con Docker:

docker-compose up --build

La API queda disponible en http://localhost:3000

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/series | Listar todas las series |
| GET | /api/series/:id | Obtener una serie por ID |
| POST | /api/series | Crear una serie |
| PUT | /api/series/:id | Editar una serie |
| DELETE | /api/series/:id | Eliminar una serie |

## CORS

CORS (Cross-Origin Resource Sharing) es una política de seguridad del navegador que bloquea peticiones entre orígenes distintos. Se configuró para permitir todos los orígenes durante desarrollo:

Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type

## Repositorio Frontend

https://github.com/tu-usuario/series-tracker-frontend

## App publicada

https://tu-url.railway.app

## Challenges implementados

- Códigos HTTP correctos (201, 204, 404, 400)
- Validación server-side con respuestas JSON descriptivas

## Reflexión

Node con Express es una combinación muy directa para construir APIs REST. La separación entre cliente y servidor hace el código más mantenible y reutilizable. PostgreSQL con Docker fue una buena decisión porque elimina problemas de configuración entre máquinas. Lo usaría de nuevo sin duda.