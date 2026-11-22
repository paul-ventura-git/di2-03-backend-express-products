
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.3',

        info: {
            title: 'Backend REST API',
            version: '1.0.0',
            description: 'Documentación de la API REST de NodeJS'
        },

        servers: [
            {
                url: 'http://localhost:8080',
                description: 'Servidor local'
            }
        ]
    },

    // Archivos donde se encuentran
    // los comentarios de documentación
    apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
