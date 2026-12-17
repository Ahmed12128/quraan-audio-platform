import { Router } from 'express';
import { getAllReciters} from '../../controllers/reciterControllers';

const router = Router();

router.get('/', getAllReciters);

export default router;