import { Router } from 'express';
import mongoose from 'mongoose';
import { Story } from '../models/Story.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/stories (with pagination & optional filters)
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const filter = { isPublic: true };
    if (req.query.topic && req.query.topic !== 'ყველა') {
      filter.topic = req.query.topic;
    }
    if (req.query.difficulty) {
      filter.difficulty = req.query.difficulty;
    }
    if (req.query.search && req.query.search.trim()) {
      const regex = { $regex: req.query.search.trim(), $options: 'i' };
      filter.$or = [
        { title: regex },
        { authorName: regex },
        { content: regex },
        { topic: regex },
      ];
    }

    const [stories, total] = await Promise.all([
      Story.find(filter)
        .populate('author', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Story.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'ok',
      data: stories,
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

// GET /api/stories/:id
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი მოთხრობის ID',
      });
    }

    const story = await Story.findById(req.params.id).populate('author', 'name email');
    if (!story) {
      return res.status(404).json({
        status: 'error',
        message: 'მოთხრობა ვერ მოიძებნა',
      });
    }

    res.status(200).json({
      status: 'ok',
      data: story,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/stories (authenticated users only)
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, content, topic, difficulty, isPublic } = req.body;

    if (!title || !content || !topic) {
      return res.status(400).json({
        status: 'error',
        message: 'გთხოვთ შეავსოთ სათაური, ტექსტი და თემა',
      });
    }

    const story = await Story.create({
      title,
      content,
      topic,
      difficulty,
      isPublic: isPublic !== undefined ? isPublic : true,
      author: req.user._id,
    });

    await story.populate('author', 'name email');

    res.status(201).json({
      status: 'ok',
      data: story,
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

// PUT /api/stories/:id (author only)
router.put('/:id', protect, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი მოთხრობის ID',
      });
    }

    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({
        status: 'error',
        message: 'მოთხრობა ვერ მოიძებნა',
      });
    }

    if (story.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'მხოლოდ ავტორს შეუძლია მოთხრობის რედაქტირება',
      });
    }

    const { title, content, topic, difficulty, isPublic } = req.body;
    if (title !== undefined) story.title = title;
    if (content !== undefined) story.content = content;
    if (topic !== undefined) story.topic = topic;
    if (difficulty !== undefined) story.difficulty = difficulty;
    if (isPublic !== undefined) story.isPublic = isPublic;

    await story.save();
    await story.populate('author', 'name email');

    res.status(200).json({
      status: 'ok',
      data: story,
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

// DELETE /api/stories/:id (author only)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი მოთხრობის ID',
      });
    }

    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({
        status: 'error',
        message: 'მოთხრობა ვერ მოიძებნა',
      });
    }

    if (story.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'მხოლოდ ავტორს შეუძლია მოთხრობის წაშლა',
      });
    }

    await story.deleteOne();

    res.status(200).json({
      status: 'ok',
      message: 'მოთხრობა წარმატებით წაიშალა',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
