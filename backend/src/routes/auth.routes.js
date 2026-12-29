import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.model.js';
import { env } from '../config/env.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

function signToken(userId) {
  return jwt.sign({ id: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
}

function formatUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    level: user.level,
    points: user.points,
    streakDays: user.streakDays,
  };
}

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'გთხოვთ შეავსოთ ყველა სავალდებულო ველი (სახელი, ელ-ფოსტა, პაროლი)',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        status: 'error',
        message: 'ამ ელ-ფოსტით მომხმარებელი უკვე რეგისტრირებულია',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    const token = signToken(user._id);

    return res.status(201).json({
      status: 'ok',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'გთხოვთ შეიყვანოთ ელ-ფოსტა და პაროლი',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'ელ-ფოსტა ან პაროლი არასწორია',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'ელ-ფოსტა ან პაროლი არასწორია',
      });
    }

    const token = signToken(user._id);

    return res.status(200).json({
      status: 'ok',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
});

router.get('/me', protect, (req, res) => {
  res.status(200).json({
    status: 'ok',
    user: formatUser(req.user),
  });
});

export default router;
