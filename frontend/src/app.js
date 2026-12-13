import {
  createStanding,
  deleteStanding,
  fetchStandings,
  fetchTournaments,
  updateStanding,
} from './api/api.js';
import { validateEntry } from './utils/helpers.js';
import {
  renderList,
  renderTournamentOptions,
  setFormMode,
  setLoading,
  showErrors,
  showLoadError,
  showStatus,
} from './ui/render.js';

const form = document.querySelector('#recap-form');
const cancelBtn = document.querySelector('#cancel-btn');
const listEl = document.querySelector('#recap-list');
const searchInput = document.querySelector('#search');
const tournamentFilter = document.querySelector('#tournament-filter');
const retryBtn = document.querySelector('#retry-btn');

let currentStandings = [];
let editingId = null;

const loadStandings = async () => {
  const tournamentId = tournamentFilter.value;
  const search = searchInput.value.trim();

  try {
    showLoadError('');
    renderList([], 'Memuat data standing dari database...');

    currentStandings = await fetchStandings({ tournamentId, search });
    const emptyText = search || tournamentId
      ? 'Tidak ada standing yang cocok dengan filter saat ini.'
      : 'Belum ada data standing. Tambahkan data lewat form di samping.';

    renderList(currentStandings, emptyText);
  } catch (error) {
    showLoadError(error.message);
    renderList([], 'Gagal memuat data standing.');
  }
};

const getFormData = () => {
  const formData = new FormData(form);
  const rawWins = formData.get('wins').trim();
  const rawLosses = formData.get('losses').trim();

  return {
    tournamentId: Number(formData.get('tournamentId')),
    playerName: formData.get('playerName').trim(),
    deckName: formData.get('deckName').trim(),
    playerAccount: formData.get('playerAccount').trim(),
    wins: rawWins === '' ? Number.NaN : Number(rawWins),
    losses: rawLosses === '' ? Number.NaN : Number(rawLosses),
    rank: formData.get('rank'),
  };
};

const resetForm = () => {
  form.reset();
  if (tournamentFilter.value) {
    form.tournamentId.value = tournamentFilter.value;
  }
  editingId = null;
  setFormMode(false);
  showErrors({});
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = getFormData();
  const errors = validateEntry(data);
  showErrors(errors);

  if (Object.keys(errors).length > 0) {
    showStatus('Periksa kembali input yang masih salah.', 'error');
    return;
  }

  try {
    setLoading(true);
    showStatus('Menyimpan standing ke database...');

    if (editingId) {
      await updateStanding(editingId, data);
      showStatus(`Standing ${data.playerName} berhasil diperbarui.`, 'success');
    } else {
      await createStanding(data);
      showStatus(`Standing ${data.playerName} berhasil ditambahkan.`, 'success');
    }

    resetForm();
    await loadStandings();
  } catch (error) {
    if (error.details) {
      showErrors(error.details);
    }
    showStatus(error.message, 'error');
  } finally {
    setLoading(false);
  }
});

listEl.addEventListener('click', async (event) => {
  const { action, id } = event.target.dataset;
  if (!action) return;

  const entryId = Number(id);
  const entry = currentStandings.find((item) => item.id === entryId);
  if (!entry) return;

  if (action === 'edit') {
    const { tournamentId, playerName, deckName, playerAccount, wins, losses, rank } = entry;
    form.tournamentId.value = String(tournamentId);
    form.playerName.value = playerName;
    form.deckName.value = deckName;
    form.playerAccount.value = playerAccount;
    form.wins.value = wins;
    form.losses.value = losses;
    form.rank.value = rank;

    editingId = entryId;
    setFormMode(true);
    showErrors({});
    showStatus(`Sedang mengedit standing ${playerName}.`);
    form.playerName.focus();
  }

  if (action === 'delete') {
    try {
      setLoading(true);
      showStatus(`Menghapus standing ${entry.playerName}...`);
      await deleteStanding(entryId);

      if (editingId === entryId) {
        resetForm();
      }
      showStatus(`Standing ${entry.playerName} dihapus.`, 'success');
      await loadStandings();
    } catch (error) {
      showStatus(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }
});

cancelBtn.addEventListener('click', () => {
  resetForm();
  showStatus('Edit dibatalkan.');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && editingId) {
    resetForm();
    showStatus('Edit dibatalkan.');
  }
});

tournamentFilter.addEventListener('change', loadStandings);

let searchTimer = null;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadStandings, 200);
});

const init = async () => {
  try {
    showLoadError('');
    showStatus('Memuat data dari server...');
    setLoading(true);

    const tournaments = await fetchTournaments();
    renderTournamentOptions(tournaments);
    if (tournaments.length > 0 && !form.tournamentId.value) {
      form.tournamentId.value = String(tournaments[0].id);
    }

    await loadStandings();
    showStatus('Data berhasil dimuat dari database.', 'success');
  } catch (error) {
    showLoadError(error.message);
    showStatus(error.message, 'error');
    renderList([], 'Tidak dapat terhubung ke API backend.');
  } finally {
    setLoading(false);
  }
};

retryBtn.addEventListener('click', init);

init();
