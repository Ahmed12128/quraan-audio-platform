import { Router } from 'express';
import { getAllReciters} from '../../controllers/reciterControllers.js';

const router = Router();

router.get('/', getAllReciters);

export default router;