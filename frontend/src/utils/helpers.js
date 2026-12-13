export const RANKS = ['Winner', 'Finalist', 'Top 4', 'Top 8', 'Peserta'];

export const isWinner = (rank) => rank === 'Winner';

export const formatRecord = (wins, losses) => `${wins} Menang, ${losses} Kalah`;

export const validateEntry = ({
  tournamentId,
  playerName,
  deckName,
  playerAccount,
  wins,
  losses,
  rank,
}) => {
  const errors = {};

  if (!Number.isInteger(tournamentId) || tournamentId <= 0) {
    errors.tournamentId = 'Pilih turnamen terlebih dahulu.';
  }

  if (!playerName.trim()) {
    errors.playerName = 'Nama wajib diisi.';
  }

  if (!deckName.trim()) {
    errors.deckName = 'Deck wajib diisi.';
  } else if (deckName.trim().length < 2) {
    errors.deckName = 'Nama deck minimal 2 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!playerAccount.trim()) {
    errors.playerAccount = 'Account wajib diisi.';
  } else if (!emailPattern.test(playerAccount)) {
    errors.playerAccount = 'Masukkan format email account yang valid.';
  }

  if (!Number.isInteger(wins) || wins < 0 || wins > 20) {
    errors.wins = 'Menang harus angka 0 sampai 20.';
  }

  if (!Number.isInteger(losses) || losses < 0 || losses > 20) {
    errors.losses = 'Kalah harus angka 0 sampai 20.';
  }

  if (!RANKS.includes(rank)) {
    errors.rank = 'Pilih rank hasil turnamen.';
  }

  return errors;
};
