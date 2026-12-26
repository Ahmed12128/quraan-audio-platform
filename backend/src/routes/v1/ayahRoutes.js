import { Router } from 'express';
import { searchAyahs} from '../../controllers/ayahControllers.js';

const router = Router();

router.get('/search', searchAyahs);

export default router;