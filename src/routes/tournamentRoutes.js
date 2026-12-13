import { Router } from 'express';
import {
  createTournament,
  deleteTournament,
  getAllTournaments,
  getTournamentById,
  updateTournament,
} from '../controllers/tournamentController.js';
import { validateIdParam, validateTournament } from '../middlewares/validator.js';

const router = Router();

router.get('/', getAllTournaments);
router.get('/:id', validateIdParam, getTournamentById);
router.post('/', validateTournament, createTournament);
router.put('/:id', validateIdParam, validateTournament, updateTournament);
router.patch('/:id', validateIdParam, validateTournament, updateTournament);
router.delete('/:id', validateIdParam, deleteTournament);

export default router;
