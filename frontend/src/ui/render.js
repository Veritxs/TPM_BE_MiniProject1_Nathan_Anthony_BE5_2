import { formatRecord, isWinner } from '../utils/helpers.js';

const listEl = document.querySelector('#recap-list');
const statusEl = document.querySelector('#status');
const loadErrorEl = document.querySelector('#load-error');
const loadErrorTextEl = document.querySelector('#load-error-text');
const tournamentFilterEl = document.querySelector('#tournament-filter');
const tournamentSelectEl = document.querySelector('#tournamentId');

const createButton = (label, action, id) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = label;
  btn.className = action;
  btn.dataset.action = action;
  btn.dataset.id = String(id);
  return btn;
};

export const renderTournamentOptions = (tournaments) => {
  const currentFilter = tournamentFilterEl.value;
  const currentSelect = tournamentSelectEl.value;

  tournamentFilterEl.replaceChildren();
  const allOption = document.createElement('option');
  allOption.value = '';
  allOption.textContent = 'Semua Turnamen';
  tournamentFilterEl.appendChild(allOption);

  tournamentSelectEl.replaceChildren();
  const placeholderOption = document.createElement('option');
  placeholderOption.value = '';
  placeholderOption.textContent = 'Pilih turnamen';
  tournamentSelectEl.appendChild(placeholderOption);

  tournaments.forEach(({ id, name, eventDate }) => {
    const label = `${name} (${eventDate})`;

    const filterOpt = document.createElement('option');
    filterOpt.value = String(id);
    filterOpt.textContent = label;
    tournamentFilterEl.appendChild(filterOpt);

    const formOpt = document.createElement('option');
    formOpt.value = String(id);
    formOpt.textContent = label;
    tournamentSelectEl.appendChild(formOpt);
  });

  if (currentFilter) {
    tournamentFilterEl.value = currentFilter;
  }
  if (currentSelect) {
    tournamentSelectEl.value = currentSelect;
  }
};

const groupByTournament = (entries) => {
  const groups = new Map();

  entries.forEach((entry) => {
    const key = entry.tournament ? entry.tournament.id : 'other';
    if (!groups.has(key)) {
      groups.set(key, {
        tournament: entry.tournament,
        items: [],
      });
    }
    groups.get(key).items.push(entry);
  });

  return [...groups.values()];
};

const createStandingItem = ({ id, playerName, deckName, playerAccount, wins, losses, rank }, index) => {
  const li = document.createElement('li');
  li.className = 'recap-item';
  if (isWinner(rank)) {
    li.classList.add('is-winner');
  }

  const mainCol = document.createElement('div');
  mainCol.className = 'item-main';

  const headerRow = document.createElement('div');
  headerRow.className = 'item-header';

  const num = document.createElement('span');
  num.className = 'rank-num';
  num.textContent = `#${index + 1}`;

  const tag = document.createElement('span');
  tag.className = 'placement-tag';
  if (isWinner(rank)) {
    tag.classList.add('is-winner');
  }
  tag.textContent = rank;

  const name = document.createElement('h4');
  name.className = 'player-name';
  name.textContent = playerName;

  headerRow.append(num, tag, name);

  const deck = document.createElement('p');
  deck.className = 'deck-line';
  deck.textContent = `Deck: ${deckName}`;

  const account = document.createElement('p');
  account.className = 'meta-line';
  account.textContent = `Account: ${playerAccount}`;

  mainCol.append(headerRow, deck, account);

  const sideCol = document.createElement('div');
  sideCol.className = 'item-side';

  const recordEl = document.createElement('span');
  recordEl.className = 'wins-pill';
  recordEl.textContent = formatRecord(wins, losses);

  const actionWrap = document.createElement('div');
  actionWrap.className = 'row-actions';
  actionWrap.append(
    createButton('Edit', 'edit', id),
    createButton('Hapus', 'delete', id)
  );

  sideCol.append(recordEl, actionWrap);
  li.append(mainCol, sideCol);
  return li;
};

export const renderList = (
  entries,
  emptyMessage = 'Belum ada data standing. Tambahkan data lewat form di samping.'
) => {
  listEl.replaceChildren();

  if (entries.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'recap-empty';
    emptyItem.textContent = emptyMessage;
    listEl.appendChild(emptyItem);
    return;
  }

  groupByTournament(entries).forEach(({ tournament, items }) => {
    const groupLi = document.createElement('li');
    groupLi.className = 'tournament-group';

    if (tournament) {
      const groupHead = document.createElement('div');
      groupHead.className = 'group-head';

      const title = document.createElement('h3');
      title.className = 'group-title';
      title.textContent = tournament.name;

      const meta = document.createElement('span');
      meta.className = 'group-meta';
      meta.textContent = `${tournament.eventDate} | ${tournament.format} | ${items.length} pemain`;

      groupHead.append(title, meta);
      groupLi.appendChild(groupHead);
    }

    const groupList = document.createElement('ul');
    groupList.className = 'group-items';

    items.forEach((entry, index) => {
      groupList.appendChild(createStandingItem(entry, index));
    });

    groupLi.appendChild(groupList);
    listEl.appendChild(groupLi);
  });
};

export const showStatus = (message, type = 'info') => {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
};

export const showLoadError = (message = '') => {
  loadErrorTextEl.textContent = message;
  loadErrorEl.classList.toggle('hidden', !message);
};

export const showErrors = (errors) => {
  const fields = [
    'tournamentId',
    'playerName',
    'deckName',
    'playerAccount',
    'wins',
    'losses',
    'rank',
  ];
  let firstInvalid = null;

  fields.forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorEl = document.querySelector(`#error-${field}`);
    const message = errors[field] || '';

    errorEl.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
    if (message && !firstInvalid) {
      firstInvalid = input;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
  }
};

export const setFormMode = (isEdit) => {
  document.querySelector('#form-title').textContent = isEdit
    ? 'Edit Standing'
    : 'Tambah Standing';
  document.querySelector('#submit-btn').textContent = isEdit
    ? 'Simpan Perubahan'
    : 'Tambah';
  document.querySelector('#cancel-btn').classList.toggle('hidden', !isEdit);
};

export const setLoading = (isLoading) => {
  document.querySelector('#submit-btn').disabled = isLoading;
};
