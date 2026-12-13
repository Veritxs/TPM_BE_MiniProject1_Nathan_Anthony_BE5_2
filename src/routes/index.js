import { Router } from 'express';
import tournamentRoutes from './tournamentRoutes.js';
import standingRoutes from './standingRoutes.js';

const router = Router();

router.use('/tournaments', tournamentRoutes);
router.use('/standings', standingRoutes);

export default router;
