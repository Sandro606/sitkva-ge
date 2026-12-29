import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env.js';
import { protect } from '../middleware/auth.middleware.js';
import { generateFallbackStory } from '../utils/fallbackStoryGenerator.js';

const router = Router();

const ALLOWED_DIFFICULTIES = ['დამწყები', 'საშუალო', 'რთული'];

router.post('/generate-story', protect, async (req, res) => {
  const { topic, character, difficulty } = req.body;

  if (!topic || !character || !difficulty) {
    return res.status(400).json({
      status: 'error',
      message: 'გთხოვთ შეავსოთ თემა, პერსონაჟი და სირთულის დონე',
    });
  }

  if (!ALLOWED_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({
      status: 'error',
      message: 'სირთულე უნდა იყოს: დამწყები, საშუალო ან რთული',
    });
  }

  if (!env.GEMINI_API_KEY) {
    return res.status(200).json({
      status: 'ok',
      data: generateFallbackStory({ topic, character, difficulty }),
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

    const prompt = `შექმენი ორიგინალური, ასაკისთვის შესაფერისი ქართული მოთხრობა წიგნიერების პლატფორმისთვის "სიტყვა.ge".
თემა: ${topic.trim()}
მთავარი პერსონაჟი: ${character.trim()}
სირთულის დონე: ${difficulty}

დააბრუნე მხოლოდ ვალიდური JSON შემდეგი სტრუქტურით:
{
  "title": "მოთხრობის სათაური",
  "content": "მოთხრობის სრული ტექსტი (მინიმუმ 3 აბზაცი)",
  "vocabulary": [
    {
      "word": "რთული სიტყვა ტექსტიდან",
      "definition": "მარტივი განმარტება ქართულად",
      "synonyms": ["სინონიმი 1", "სინონიმი 2"]
    }
  ],
  "questions": [
    {
      "questionText": "წაკითხულის გააზრების კითხვა",
      "options": ["პასუხი 1", "პასუხი 2", "პასუხი 3", "პასუხი 4"],
      "correctAnswer": 0,
      "explanation": "მოკლე განმარტება"
    }
  ]
}

მოთხოვნები:
- vocabulary მასივში უნდა იყოს ზუსტად 5 სიტყვა.
- questions მასივში უნდა იყოს ზუსტად 5 კითხვა, თითოეულს ზუსტად 4 სავარაუდო პასუხი და correctAnswer ინდექსი (0-დან 3-მდე).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text);

    return res.status(200).json({
      status: 'ok',
      data: {
        ...parsed,
        source: 'Gemini AI',
        isFallback: false,
      },
    });
  } catch (error) {
    console.error('Gemini API failure, using fallback:', {
      name: error?.name,
      status: error?.status,
      message: error?.message,
    });

    return res.status(200).json({
      status: 'ok',
      data: generateFallbackStory({ topic, character, difficulty }),
    });
  }
});

export default router;
