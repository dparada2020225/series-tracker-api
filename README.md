# Series Tracker — Backend

API REST construida con Node.js, Express y PostgreSQL. Sirve datos en JSON para el cliente de Series Tracker.

## Screenshot

![Series Tracker](screenshot.png)

## Stack
- Node.js + Express
- PostgreSQL
- Docker + Docker Compose

## Correr en local

1. Clona el repositorio
2. Crea un archivo .env en la raíz con estas variables:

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
| GET | /api/series/:id/rating | Obtener ratings de una serie |
| POST | /api/series/:id/rating | Agregar un rating |
| DELETE | /api/series/:id/rating/:ratingId | Eliminar un rating |

## Swagger UI

https://series-tracker-api-t5ah.onrender.com/api-docs

## CORS

CORS es una política de seguridad del navegador que bloquea peticiones entre orígenes distintos. Se configuró Access-Control-Allow-Origin: * para permitir peticiones desde cualquier origen durante desarrollo.

## Repositorio Frontend

https://github.com/dparada2020225/series-tracker-client

## App publicada

https://dparada2020225.github.io/series-tracker-client/

## Challenges implementados

- Códigos HTTP correctos (201, 204, 404, 400)
- Validación server-side con respuestas JSON descriptivas
- Búsqueda por nombre con ?q=
- Ordenamiento con ?sort= y ?order=
- Paginación con ?page= y ?limit=
- Spec de OpenAPI/Swagger escrita y precisa
- Swagger UI corriendo desde el backend
- Sistema de rating con tabla propia y endpoints REST propios

## Reflexión

Node con Express es una combinación muy directa para construir APIs REST. La separación entre cliente y servidor hace el código más mantenible y reutilizable. PostgreSQL con Docker fue una buena decisión porque elimina problemas de configuración entre máquinas. Lo usaría de nuevo sin duda.