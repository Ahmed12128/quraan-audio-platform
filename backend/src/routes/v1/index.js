import { Router } from 'express';
import surahRoutes from './surahRoutes.js';
import reciterRoutes from './reciterRoutes.js';
import ayahRoutes from './ayahRoutes.js';

const router = Router();

router.use('/surahs', surahRoutes);
router.use('/reciters', reciterRoutes);
router.use('/ayahs', ayahRoutes);

export default router;