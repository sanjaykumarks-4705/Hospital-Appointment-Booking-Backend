import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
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
app.use(cors());
app.use('/apis', SwaggerUi.serve , SwaggerUi.setup(swaggerSpec));

app.use('/api',AuthUser);
app.use('/api',AuthHospital);
app.use('/api',AuthDoctor);
app.use('/api',AuthAppointment);


app.get('/event',(req,res)=>{
    res.setHeader('Content-type','text/event-stream');
    res.setHeader('Cache-Control','no-cache');
    res.setHeader('Connection','keep-alive');

    // res.write('data: Welcome to SEE Handling\n\n');

    let count=0;
    const interval = setInterval(()=>{
        count++;
        res.write(`data: Message ${count}\n\n`);
    },1000);

    req.on('close',()=>{
        clearInterval(interval);
        console.log('Client Disconnected');        
    });
})

app.listen(port,() =>{
    console.log("Server Connected to Port =",port);
});