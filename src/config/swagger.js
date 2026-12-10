import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition:{
        openapi: '3.0.0',
        info:{
            "title": "Hospital Api",
            "version": '1.0.0',
            "description": "Api Documentation"
        },
        servers: [{
            url: 'http://localhost:5007'
        }]
    },
    apis: ['./src/routes/*.js']
    
}
const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec