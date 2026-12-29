import { Router } from 'express';
import mongoose from 'mongoose';
import { Quiz } from '../models/Quiz.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/quizzes (public, paginated, never exposes correctAnswer)
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.difficulty) {
      filter.difficulty = req.query.difficulty;
    }

    const [quizzes, total] = await Promise.all([
      Quiz.find(filter)
        .select('-questions.correctAnswer -questions.explanation')
        .populate('createdBy', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Quiz.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'ok',
      data: quizzes,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/quizzes/:id (public, never exposes correctAnswer)
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი ქვიზის ID',
      });
    }

    const quiz = await Quiz.findById(req.params.id)
      .select('-questions.correctAnswer -questions.explanation')
      .populate('createdBy', 'name');

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'ქვიზი ვერ მოიძებნა',
      });
    }

    res.status(200).json({
      status: 'ok',
      data: quiz,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/quizzes/:id/submit (grades quiz and returns score + explanations)
router.post('/:id/submit', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი ქვიზის ID',
      });
    }

    const { answers } = req.body;
    if (!Array.isArray(answers)) {
      return res.status(400).json({
        status: 'error',
        message: 'პასუხები უნდა იყოს მასივის ფორმატში',
      });
    }

    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'ქვიზი ვერ მოიძებნა',
      });
    }

    let score = 0;
    const results = quiz.questions.map((q, idx) => {
      const selectedAnswer = answers[idx] ?? null;
      const isCorrect = selectedAnswer === q.correctAnswer;
      if (isCorrect) score++;
      return {
        questionText: q.questionText,
        options: q.options,
        selectedAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation || '',
      };
    });

    res.status(200).json({
      status: 'ok',
      data: {
        score,
        total: quiz.questions.length,
        results,
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/quizzes (authenticated users only)
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, description, questions, difficulty } = req.body;

    if (!title || !description || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'გთხოვთ შეავსოთ სათაური, აღწერა და მინიმუმ ერთი კითხვა',
      });
    }

    const quiz = await Quiz.create({
      title,
      description,
      questions,
      difficulty,
      createdBy: req.user._id,
    });

    await quiz.populate('createdBy', 'name');

    res.status(201).json({
      status: 'ok',
      data: quiz,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        status: 'error',
        message: error.message,
      });
    }
    next(error);
  }
});

// PUT /api/quizzes/:id (author only)
router.put('/:id', protect, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი ქვიზის ID',
      });
    }

    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'ქვიზი ვერ მოიძებნა',
      });
    }

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'მხოლოდ ავტორს შეუძლია ქვიზის რედაქტირება',
      });
    }

    const { title, description, questions, difficulty } = req.body;
    if (title !== undefined) quiz.title = title;
    if (description !== undefined) quiz.description = description;
    if (questions !== undefined) quiz.questions = questions;
    if (difficulty !== undefined) quiz.difficulty = difficulty;

    await quiz.save();
    await quiz.populate('createdBy', 'name');

    res.status(200).json({
      status: 'ok',
      data: quiz,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        status: 'error',
        message: error.message,
      });
    }
    next(error);
  }
});

// DELETE /api/quizzes/:id (author only)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი ქვიზის ID',
      });
    }

    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'ქვიზი ვერ მოიძებნა',
      });
    }

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'მხოლოდ ავტორს შეუძლია ქვიზის წაშლა',
      });
    }

    await quiz.deleteOne();

    res.status(200).json({
      status: 'ok',
      message: 'ქვიზი წარმატებით წაიშალა',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
