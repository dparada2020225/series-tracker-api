const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Series Tracker API',
      version: '1.0.0',
      description: 'API REST para gestionar tu colección de series',
    },
    servers: [
      { url: 'http://localhost:3000/api', description: 'Local' }
    ],
    components: {
      schemas: {
        Serie: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Breaking Bad' },
            genre: { type: 'string', example: 'Drama' },
            status: { type: 'string', enum: ['pendiente', 'viendo', 'completada'], example: 'viendo' },
            rating: { type: 'number', example: 9.5 },
            image_url: { type: 'string', example: 'https://...' },
            created_at: { type: 'string', format: 'date-time' }
          }
        },
        SerieInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: { type: 'string', example: 'Breaking Bad' },
            genre: { type: 'string', example: 'Drama' },
            status: { type: 'string', enum: ['pendiente', 'viendo', 'completada'] },
            rating: { type: 'number', minimum: 0, maximum: 10 },
            image_url: { type: 'string' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            errors: { type: 'array', items: { type: 'string' } }
          }
        }
      }
    },
    paths: {
      '/series': {
        get: {
          summary: 'Listar todas las series',
          tags: ['Series'],
          parameters: [
            { name: 'q', in: 'query', schema: { type: 'string' }, description: 'Buscar por nombre' },
            { name: 'sort', in: 'query', schema: { type: 'string', enum: ['title', 'rating', 'created_at', 'genre'] } },
            { name: 'order', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'] } },
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 12 } }
          ],
          responses: {
            200: {
              description: 'Lista de series con paginación',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { type: 'array', items: { '$ref': '#/components/schemas/Serie' } },
                      pagination: {
                        type: 'object',
                        properties: {
                          total: { type: 'integer' },
                          page: { type: 'integer' },
                          limit: { type: 'integer' },
                          totalPages: { type: 'integer' }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Crear una serie',
          tags: ['Series'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { '$ref': '#/components/schemas/SerieInput' }
              }
            }
          },
          responses: {
            201: { description: 'Serie creada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Serie' } } } },
            400: { description: 'Datos inválidos', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Error' } } } }
          }
        }
      },
      '/series/{id}': {
        get: {
          summary: 'Obtener una serie por ID',
          tags: ['Series'],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Serie encontrada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Serie' } } } },
            404: { description: 'No encontrada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Error' } } } }
          }
        },
        put: {
          summary: 'Editar una serie',
          tags: ['Series'],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { '$ref': '#/components/schemas/SerieInput' }
              }
            }
          },
          responses: {
            200: { description: 'Serie actualizada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Serie' } } } },
            404: { description: 'No encontrada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Error' } } } }
          }
        },
        delete: {
          summary: 'Eliminar una serie',
          tags: ['Series'],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            204: { description: 'Eliminada correctamente' },
            404: { description: 'No encontrada', content: { 'application/json': { schema: { '$ref': '#/components/schemas/Error' } } } }
          }
        }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;