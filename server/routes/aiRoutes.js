import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();

// 1. POST /api/ai/draft (guarded by Session 8 protect JWT middleware)
router.post('/draft', protect, async (req, res) => {
  const { titre } = req.body;

  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Title required (min 3 chars).' });
  }

  try {
    const brouillon = await genererBrouillon(titre.trim());
    res.status(200).json({ brouillon });
  } catch (err) {
    res.status(502).json({ message: 'Gemini generation failed.' });
  }
});

// 2. POST /api/ai/summarize (3-point structured JSON consumed by ArticleDetail.jsx)
router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;

  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Content too short to summarize.' });
  }

  try {
    const synthese = await resumerArticle(titre || 'MERN Article', contenu.trim());
    res.status(200).json(synthese);
  } catch (err) {
    res.status(502).json({ message: 'Gemini summary failed.' });
  }
});

export default router;