import { Router } from 'express';
import {
  createStanding,
  deleteStanding,
  getAllStandings,
  getStandingById,
  updateStanding,
} from '../controllers/standingController.js';
import { validateIdParam, validateStanding } from '../middlewares/validator.js';

const router = Router();

router.get('/', getAllStandings);
router.get('/:id', validateIdParam, getStandingById);
router.post('/', validateStanding, createStanding);
router.put('/:id', validateIdParam, validateStanding, updateStanding);
router.patch('/:id', validateIdParam, validateStanding, updateStanding);
router.delete('/:id', validateIdParam, deleteStanding);

export default router;
