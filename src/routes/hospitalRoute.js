import express from 'express'
import { addHospital, getHospitals } from '../controller/hospitalController.js';

const AuthHospital = express.Router();

/**
 * @swagger
 * /api/add/hospital:
 *   post:
 *     summary: Add a new hospital
 *     tags: [Hospital]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hospital_id
 *               - name
 *               - location
 *             properties:
 *               hospital_id:
 *                 type: string
 *                 description: Unique identifier for the hospital
 *                 example: HOSP101
 *               name:
 *                 type: string
 *                 description: Name of the hospital
 *                 example: City Care Hospital
 *               location:
 *                 type: string
 *                 description: Location or address of the hospital
 *                 example: Coimbatore, Tamil Nadu
 *     responses:
 *       201:
 *         description: Hospital added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Hospital added successfully
 *       400:
 *         description: Bad request (e.g., hospital_id already exists or missing fields)
 *       500:
 *         description: Internal server error
 */

AuthHospital.post('/add/hospital',addHospital);

/**
 * @swagger
 * /api/get/hospitals:
 *   get:
 *     summary: Retrieve all hospitals
 *     tags: [Hospital]
 *     responses:
 *       200:
 *         description: A list of all hospitals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Auto-generated MongoDB ID
 *                     example: 65a1b2c3d4e5f67890123456
 *                   hospital_id:
 *                     type: string
 *                     description: Unique identifier for the hospital
 *                     example: HOSP101
 *                   name:
 *                     type: string
 *                     description: Name of the hospital
 *                     example: City Care Hospital
 *                   location:
 *                     type: string
 *                     description: Location or address of the hospital
 *                     example: Coimbatore, Tamil Nadu
 *       500:
 *         description: Internal server error
 */

AuthHospital.get('/get/hospitals',getHospitals);

export default AuthHospital