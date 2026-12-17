import { Router } from 'express';
import { getAllSurahs, getSurahPlayback } from '../../controllers/surahController.js';

const router = Router();

router.get('/', getAllSurahs);
router.get('/:surahNumber/playback', getSurahPlayback);

export default router;