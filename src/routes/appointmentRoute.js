import express from 'express'
import { bookAppointment, cancelAppointment } from '../controller/appointmentController.js';

const AuthAppointment = express.Router();

/**
 * @swagger
 * /api/book/appointment:
 *   post:
 *     summary: Book an appointment with a doctor
 *     description: Creates a new appointment using the doctor's MongoDB ObjectId.
 *     tags: [Appointment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - doctor_id
 *             properties:
 *               doctor_id:
 *                 type: string
 *                 description: MongoDB ObjectId referencing the doctor model (_id)
 *                 example: 65a1b2c3d4e5f67890999999
 *     responses:
 *       201:
 *         description: Appointment booked successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Appointment booked successfully
 *       400:
 *         description: Bad request (e.g., missing or invalid doctor_id)
 *       404:
 *         description: Doctor not found
 *       500:
 *         description: Internal server error
 */

AuthAppointment.post('/book/appointment',bookAppointment);

/**
 * @swagger
 * /api/cancel/appointment:
 *   post:
 *     summary: Cancel an existing appointment
 *     description: Cancels a booked appointment using its MongoDB ObjectId.
 *     tags: [Appointment]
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
 *                 description: MongoDB ObjectId of the appointment record
 *                 example: 65a1b2c3d4e5f67890888888
 *     responses:
 *       200:
 *         description: Appointment cancelled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Appointment cancelled successfully
 *       400:
 *         description: Bad request (e.g., missing or invalid appointment ID)
 *       404:
 *         description: Appointment not found
 *       500:
 *         description: Internal server error
 */

AuthAppointment.post('/cancel/appointment',cancelAppointment);

export default AuthAppointment