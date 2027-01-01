import crypto from 'crypto';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { Story } from '../models/Story.model.js';
import { Quiz } from '../models/Quiz.model.js';
import { Vocabulary } from '../models/Vocabulary.model.js';
import { User } from '../models/User.model.js';
import { authenticWorks } from '../utils/seedStories.js';
import { quizzesData } from '../utils/seedQuizzes.js';
import { dictionaryWords } from '../utils/seedDictionary.js';

const router = Router();

function safeCompare(a, b) {
  const hashA = crypto.createHash('sha256').update(String(a)).digest();
  const hashB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// POST /api/admin/seed (temporary, secret-protected)
router.post('/', async (req, res, next) => {
  try {
    const expectedSecret = process.env.SEED_SECRET;
    if (!expectedSecret) {
      return res.status(404).json({
        status: 'error',
        message: 'Route not found',
      });
    }

    const providedSecret = req.headers['x-seed-secret'];
    if (!providedSecret) {
      return res.status(403).json({
        status: 'error',
        message: 'Missing x-seed-secret header',
      });
    }

    if (!safeCompare(providedSecret, expectedSecret)) {
      return res.status(403).json({
        status: 'error',
        message: 'x-seed-secret does not match SEED_SECRET',
      });
    }

    let systemUser = await User.findOne({ email: 'system@sitkva.ge' });
    if (!systemUser) {
      const randomPassword = crypto.randomBytes(32).toString('hex');
      const hashedPassword = await bcrypt.hash(randomPassword, 10);
      systemUser = await User.create({
        name: 'სიტყვა.ge',
        email: 'system@sitkva.ge',
        password: hashedPassword,
        role: 'admin',
      });
    }

    let storiesInserted = 0;
    let storiesExisting = 0;
    for (const work of authenticWorks) {
      const exists = await Story.findOne({ title: work.title, isCatalog: true });
      if (exists) {
        storiesExisting++;
      } else {
        await Story.create(work);
        storiesInserted++;
      }
    }

    let quizzesInserted = 0;
    let quizzesExisting = 0;
    for (const quiz of quizzesData) {
      const exists = await Quiz.findOne({ title: quiz.title });
      if (exists) {
        quizzesExisting++;
      } else {
        await Quiz.create({ ...quiz, createdBy: systemUser._id });
        quizzesInserted++;
      }
    }

    let vocabInserted = 0;
    let vocabExisting = 0;
    for (const item of dictionaryWords) {
      const exists = await Vocabulary.findOne({ word: item.word, isCatalog: true });
      if (exists) {
        vocabExisting++;
      } else {
        await Vocabulary.create({
          ...item,
          isCatalog: true,
          user: systemUser._id,
        });
        vocabInserted++;
      }
    }

    return res.status(200).json({
      status: 'ok',
      counts: {
        stories: { inserted: storiesInserted, existing: storiesExisting },
        quizzes: { inserted: quizzesInserted, existing: quizzesExisting },
        vocabulary: { inserted: vocabInserted, existing: vocabExisting },
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
