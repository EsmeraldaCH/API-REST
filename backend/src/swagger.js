const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Firebird - Artículos',
      version: '1.0.0',
      description: 'API pública (solo lectura) para consultar ARTICULOS y CLAVES_ARTICULOS'
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
