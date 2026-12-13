import { AppError } from '../utils/response.js';

export const RANKS = ['Winner', 'Finalist', 'Top 4', 'Top 8', 'Peserta'];
export const FORMATS = ['Standard', 'Expanded', 'GLC'];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateIdParam = (req, _res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError(400, 'ID harus berupa bilangan bulat positif.'));
  }
  req.parsedId = id;
  return next();
};

export const validateTournament = (req, _res, next) => {
  const body = req.body || {};
  const isPartial = req.method === 'PATCH';

  if (isPartial && Object.keys(body).length === 0) {
    return next(new AppError(400, 'Body request tidak boleh kosong.'));
  }

  const { name, eventDate, format } = body;
  const errors = {};
  const validated = {};

  if (!isPartial || name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2) {
      errors.name = 'Nama turnamen minimal 2 karakter.';
    } else {
      validated.name = name.trim();
    }
  }

  if (!isPartial || eventDate !== undefined) {
    if (typeof eventDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate.trim())) {
      errors.eventDate = 'Tanggal turnamen harus berformat YYYY-MM-DD.';
    } else {
      validated.eventDate = eventDate.trim();
    }
  }

  if (!isPartial || format !== undefined) {
    const resolvedFormat = format === undefined ? 'Standard' : format;
    if (typeof resolvedFormat !== 'string' || !FORMATS.includes(resolvedFormat.trim())) {
      errors.format = `Format harus salah satu dari: ${FORMATS.join(', ')}.`;
    } else {
      validated.format = resolvedFormat.trim();
    }
  }

  if (Object.keys(errors).length > 0) {
    return next(new AppError(400, 'Input turnamen tidak valid.', errors));
  }

  req.validatedBody = validated;
  return next();
};

export const validateStanding = (req, _res, next) => {
  const body = req.body || {};
  const isPartial = req.method === 'PATCH';

  if (isPartial && Object.keys(body).length === 0) {
    return next(new AppError(400, 'Body request tidak boleh kosong.'));
  }

  const { playerName, deckName, playerAccount, wins, losses, rank, tournamentId } = body;
  const errors = {};
  const validated = {};

  if (!isPartial || playerName !== undefined) {
    if (typeof playerName !== 'string' || !playerName.trim()) {
      errors.playerName = 'Nama wajib diisi.';
    } else {
      validated.playerName = playerName.trim();
    }
  }

  if (!isPartial || deckName !== undefined) {
    if (typeof deckName !== 'string' || deckName.trim().length < 2) {
      errors.deckName = 'Nama deck minimal 2 karakter.';
    } else {
      validated.deckName = deckName.trim();
    }
  }

  if (!isPartial || playerAccount !== undefined) {
    if (typeof playerAccount !== 'string' || !emailPattern.test(playerAccount.trim())) {
      errors.playerAccount = 'Masukkan format email account yang valid.';
    } else {
      validated.playerAccount = playerAccount.trim();
    }
  }

  if (!isPartial || wins !== undefined) {
    const parsedWins = Number(wins);
    if (wins === '' || wins === undefined || !Number.isInteger(parsedWins) || parsedWins < 0 || parsedWins > 20) {
      errors.wins = 'Menang harus angka 0 sampai 20.';
    } else {
      validated.wins = parsedWins;
    }
  }

  if (!isPartial || losses !== undefined) {
    const parsedLosses = Number(losses);
    if (losses === '' || losses === undefined || !Number.isInteger(parsedLosses) || parsedLosses < 0 || parsedLosses > 20) {
      errors.losses = 'Kalah harus angka 0 sampai 20.';
    } else {
      validated.losses = parsedLosses;
    }
  }

  if (!isPartial || rank !== undefined) {
    if (typeof rank !== 'string' || !RANKS.includes(rank.trim())) {
      errors.rank = 'Pilih rank hasil turnamen yang valid.';
    } else {
      validated.rank = rank.trim();
    }
  }

  if (!isPartial || tournamentId !== undefined) {
    const parsedTournamentId = Number(tournamentId);
    if (!Number.isInteger(parsedTournamentId) || parsedTournamentId <= 0) {
      errors.tournamentId = 'Pilih turnamen yang valid.';
    } else {
      validated.tournamentId = parsedTournamentId;
    }
  }

  if (Object.keys(errors).length > 0) {
    return next(new AppError(400, 'Input standing tidak valid.', errors));
  }

  req.validatedBody = validated;
  return next();
};
