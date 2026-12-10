import express from 'express'
import dotenv from 'dotenv'
import SwaggerUi from 'swagger-ui-express'
import dbConnection from './src/config/db.js';
import AuthUser from './src/routes/userRoute.js';
import AuthHospital from './src/routes/hospitalRoute.js';
import AuthDoctor from './src/routes/doctorRoute.js';
import AuthAppointment from './src/routes/appointmentRoute.js';
import swaggerSpec from './src/config/swagger.js';
dotenv.config();

let port = process.env.PORT;
const app = express();

await dbConnection();
app.use(express.json());
app.use('/apis', SwaggerUi.serve , SwaggerUi.setup(swaggerSpec));

app.use('/api',AuthUser);
app.use('/api',AuthHospital);
app.use('/api',AuthDoctor);
app.use('/api',AuthAppointment);

app.listen(port,() =>{
    console.log("Server Connected to Port =",port);
});