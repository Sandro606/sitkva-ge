import { Router } from 'express';
import mongoose from 'mongoose';
import { Vocabulary } from '../models/Vocabulary.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.use(protect);

// GET /api/vocabulary (with pagination, category & search by word/definition/category)
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(req.query.limit, 10) || 100));
    const skip = (page - 1) * limit;

    const filter = {
      $or: [{ isCatalog: true }, { user: req.user._id }],
    };

    if (req.query.category && req.query.category !== 'ყველა') {
      filter.category = req.query.category;
    }

    if (req.query.search && req.query.search.trim()) {
      const regex = { $regex: req.query.search.trim(), $options: 'i' };
      filter.$and = [
        {
          $or: [{ word: regex }, { definition: regex }, { category: regex }],
        },
      ];
    }

    const [words, total] = await Promise.all([
      Vocabulary.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Vocabulary.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'ok',
      data: words,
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

// GET /api/vocabulary/:id
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი სიტყვის ID',
      });
    }

    const entry = await Vocabulary.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({
        status: 'error',
        message: 'სიტყვა ვერ მოიძებნა',
      });
    }

    res.status(200).json({
      status: 'ok',
      data: entry,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/vocabulary
router.post('/', async (req, res, next) => {
  try {
    const { word, definition, synonyms, exampleSentence } = req.body;

    if (!word || !definition) {
      return res.status(400).json({
        status: 'error',
        message: 'გთხოვთ შეავსოთ სიტყვა და განმარტება',
      });
    }

    const trimmedWord = word.trim();
    const existing = await Vocabulary.findOne({
      user: req.user._id,
      word: trimmedWord,
    });

    if (existing) {
      return res.status(409).json({
        status: 'error',
        message: 'ეს სიტყვა უკვე დამატებულია თქვენს ლექსიკონში',
      });
    }

    const entry = await Vocabulary.create({
      word: trimmedWord,
      definition: definition.trim(),
      synonyms: Array.isArray(synonyms) ? synonyms : [],
      exampleSentence: exampleSentence ? exampleSentence.trim() : '',
      user: req.user._id,
    });

    res.status(201).json({
      status: 'ok',
      data: entry,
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

// PUT /api/vocabulary/:id
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი სიტყვის ID',
      });
    }

    const entry = await Vocabulary.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({
        status: 'error',
        message: 'სიტყვა ვერ მოიძებნა',
      });
    }

    const { word, definition, synonyms, exampleSentence } = req.body;

    if (word !== undefined) {
      const trimmedWord = word.trim();
      if (trimmedWord !== entry.word) {
        const duplicate = await Vocabulary.findOne({
          user: req.user._id,
          word: trimmedWord,
          _id: { $ne: entry._id },
        });
        if (duplicate) {
          return res.status(409).json({
            status: 'error',
            message: 'ეს სიტყვა უკვე არსებობს თქვენს ლექსიკონში',
          });
        }
      }
      entry.word = trimmedWord;
    }

    if (definition !== undefined) entry.definition = definition.trim();
    if (synonyms !== undefined) {
      entry.synonyms = Array.isArray(synonyms) ? synonyms : [];
    }
    if (exampleSentence !== undefined) {
      entry.exampleSentence = exampleSentence.trim();
    }

    await entry.save();

    res.status(200).json({
      status: 'ok',
      data: entry,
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

// DELETE /api/vocabulary/:id
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'არასწორი სიტყვის ID',
      });
    }

    const entry = await Vocabulary.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({
        status: 'error',
        message: 'სიტყვა ვერ მოიძებნა',
      });
    }

    res.status(200).json({
      status: 'ok',
      message: 'სიტყვა წარმატებით წაიშალა',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
