import { Router } from 'express';
import { getDailyStats, getWeeklyStats } from '../controllers/statsController';

const router = Router();

router.get('/daily', getDailyStats);
router.get('/weekly', getWeeklyStats);

export default router;
