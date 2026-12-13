const API_BASE_URL = 'http://localhost:3000/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(payload?.message || 'Gagal terhubung ke server.');
    error.details = payload?.errors || null;
    throw error;
  }

  return payload?.data ?? payload;
};

export const fetchTournaments = () => request('/tournaments');

export const fetchStandings = ({ tournamentId = '', search = '' } = {}) => {
  const params = new URLSearchParams();
  if (tournamentId) {
    params.set('tournamentId', String(tournamentId));
  }
  if (search.trim()) {
    params.set('search', search.trim());
  }
  const query = params.toString();
  return request(`/standings${query ? `?${query}` : ''}`);
};

export const createStanding = (data) =>
  request('/standings', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const updateStanding = (id, data) =>
  request(`/standings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const deleteStanding = (id) =>
  request(`/standings/${id}`, {
    method: 'DELETE',
  });
