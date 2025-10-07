import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult, ValidationError } from 'express-validator';
import User from '../models/User';
import { generateToken } from '../middleware/auth';
import logger from '../utils/logger';

interface RegisterBody {
  username: string;
  email: string;
  password: string;
}

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body as RegisterBody;

    // Check if user already exists
    const existingUser = await User.query()
      .where('username', username)
      .orWhere('email', email)
      .first();

    if (existingUser) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await User.query().insert({
      username,
      email,
      password_hash: passwordHash,
    });

    // Generate token
    const token = generateToken({ id: user.id, username: user.username, email: user.email });

    return res.status(201).json({
      message: 'User created successfully! Welcome to AI Kids Learning! 🎉',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    logger.error({ error }, 'Registration error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};

interface LoginBody {
  username: string;
  password: string;
}

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body as LoginBody;

    // Find user
    const user = await User.query()
      .where('username', username)
      .first();

    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Generate token
    const token = generateToken({ 
      id: user.id, 
      username: user.username, 
      email: user.email 
    });

    return res.json({
      message: `Welcome back, ${user.username}! Ready to learn with AI? 🤖✨`,
      token,
      user: { 
        id: user.id, 
        username: user.username, 
        email: user.email
      }
    });
  } catch (error) {
    logger.error({ error }, 'Login error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const validateRegistration = [
  body('username')
    .isLength({ min: 3, max: 20 })
    .withMessage('Username must be between 3 and 20 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

export const validateLogin = [
  body('username')
    .notEmpty()
    .withMessage('Username is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];
