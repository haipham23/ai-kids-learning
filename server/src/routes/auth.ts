import { Router } from 'express';
import { register, login, validateRegistration, validateLogin } from '../controllers/authController';

const router = Router();

router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);

export default router;
