import express from 'express'
import { adddoctor, editdoctor, getdoctor, getdoctors } from '../controller/doctorController.js';

const AuthDoctor = express.Router();

/**
 * @swagger
 * /api/add/doctor:
 *   post:
 *     summary: Add a new doctor
 *     tags: [Doctor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hospital_id
 *               - doctor_user_id
 *               - specialist
 *             properties:
 *               hospital_id:
 *                 type: string
 *                 description: MongoDB ObjectId referencing the hospitals collection
 *                 example: 65a1b2c3d4e5f67890123456
 *               doctor_user_id:
 *                 type: string
 *                 description: MongoDB ObjectId referencing the users collection
 *                 example: 65a1b2c3d4e5f67890654321
 *               specialist:
 *                 type: string
 *                 description: Medical specialization of the doctor
 *                 example: Cardiologist
 *               status:
 *                 type: string
 *                 description: Availability status of the doctor
 *                 default: available
 *                 example: available
 *     responses:
 *       201:
 *         description: Doctor added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Doctor added successfully
 *       400:
 *         description: Bad request (e.g., invalid ObjectId or missing required fields)
 *       500:
 *         description: Internal server error
 */

AuthDoctor.post('/add/doctor',adddoctor);

/**
 * @swagger
 * /api/edit/doctor:
 *   post:
 *     summary: Edit an existing doctor's details
 *     tags: [Doctor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: string
 *                 description: MongoDB ObjectId of the doctor record to update
 *                 example: 65a1b2c3d4e5f67890987654
 *               hospital_id:
 *                 type: string
 *                 description: Updated MongoDB ObjectId referencing the hospitals collection
 *                 example: 65a1b2c3d4e5f67890123456
 *               doctor_user_id:
 *                 type: string
 *                 description: Updated MongoDB ObjectId referencing the users collection
 *                 example: 65a1b2c3d4e5f67890654321
 *               specialist:
 *                 type: string
 *                 description: Updated medical specialization
 *                 example: Neurologist
 *               status:
 *                 type: string
 *                 description: Updated availability status
 *                 example: available
 *     responses:
 *       200:
 *         description: Doctor updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Doctor updated successfully
 *       400:
 *         description: Bad request (e.g., invalid ObjectId or missing identifier)
 *       404:
 *         description: Doctor not found
 *       500:
 *         description: Internal server error
 */
AuthDoctor.post('/edit/doctor', editdoctor);

/**
 * @swagger
 * /api/get/doctors:
 *   post:
 *     summary: Retrieve available doctors by hospital ID
 *     description: Fetches all doctors belonging to the specified hospital whose status is "available".
 *     tags: [Doctor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hospital_id
 *             properties:
 *               hospital_id:
 *                 type: string
 *                 description: MongoDB ObjectId of the hospital
 *                 example: 65a1b2c3d4e5f67890123456
 *     responses:
 *       200:
 *         description: List of available doctors for the specified hospital
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Auto-generated MongoDB ID of the doctor record
 *                     example: 65a1b2c3d4e5f67890999999
 *                   hospital_id:
 *                     type: string
 *                     description: MongoDB ObjectId referencing the hospitals collection
 *                     example: 65a1b2c3d4e5f67890123456
 *                   Doctor_name:
 *                     type: string
 *                     description: Name of the Doctor
 *                     example: sanjay
 *                   specialist:
 *                     type: string
 *                     example: Cardiologist
 *                   status:
 *                     type: string
 *                     example: available
 *       400:
 *         description: Bad request (e.g., missing or invalid hospital_id)
 *       404:
 *         description: No available doctors found for this hospital
 *       500:
 *         description: Internal server error
 */

AuthDoctor.post('/get/doctors',getdoctors);

/**
 * @swagger
 * /api/doctor:
 *   post:
 *     summary: Retrieve specific doctor details
 *     description: Fetches the details of a single doctor based on the _id.
 *     tags: [Doctor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: string
 *                 description: MongoDB ObjectId of the doctor Model and joined with User Model
 *                 example: 65a1b2c3d4e5f67890999999
 *     responses:
 *       200:
 *         description: Specific doctor details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: Auto-generated MongoDB ID of the doctor record
 *                   example: 65a1b2c3d4e5f67890999999
 *                 hospital_id:
 *                   type: string
 *                   description: MongoDB ObjectId referencing the hospitals collection
 *                   example: 65a1b2c3d4e5f67890123456
 *                 doctor_user_id:
 *                   type: string
 *                   description: MongoDB ObjectId referencing the users collection
 *                   example: 65a1b2c3d4e5f67890654321
 *                 Doctor_name:
 *                   type: string
 *                   example: sanjay
 *                 specialist:
 *                   type: string
 *                   example: Cardiologist
 *                 status:
 *                   type: string
 *                   example: available
 *       400:
 *         description: Bad request (e.g., missing or invalid ID)
 *       404:
 *         description: Doctor not found
 *       500:
 *         description: Internal server error
 */

AuthDoctor.post('/doctor',getdoctor);

export default AuthDoctor