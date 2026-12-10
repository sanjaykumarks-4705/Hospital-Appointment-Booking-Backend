import express from 'express'
import { addUser, getUser } from '../controller/userController.js';

const AuthUser = express.Router();

/**
 * @swagger
 * /api/user/register:
 *   post:
 *     summary: Register a new user
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: StrongPassword123!
 *               role:
 *                 type: string
 *                 example: doctor
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User registered successfully
 *       400:
 *         description: Bad request (e.g., email already exists or missing fields)
 *       500:
 *         description: Internal server error
 */

AuthUser.post('/user/register',addUser);

/**
 * @swagger
 * /api/get/user:
 *   post:
 *     summary: Get user details
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "64f8a9b2c1e4a2b3c4d5e6f7"
 *               role:
 *                 type: string
 *                 example: doctor
 *                  
 *     responses:
 *       200:
 *         description: User details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "64f8a9b2c1e4a2b3c4d5e6f7"
 *                 name:
 *                   type: string
 *                   example: "sanjay"
 *                 email:
 *                   type: string
 *                   example: "sanjay@example.com"
 *                 role:
 *                   type: string
 *                   example: doctor
 *       401:
 *         description: Unauthorized - Missing or invalid token
 *       404:
 *         description: User not found
 */

AuthUser.post('/get/user',getUser);
export default AuthUser