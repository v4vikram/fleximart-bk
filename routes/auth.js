import express from 'express';
import { signup, login, getMe, logout } from '../controllers/authController.js';
import { validate } from '../middleware/validateHandler.js';
import { loginSchema, registerSchema } from '../schema/authSchema.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/signup', validate(registerSchema),  signup);
router.post('/login',  validate(loginSchema), login);
router.get('/logout', protect, logout);
router.get('/me', protect, getMe);


export default router;
