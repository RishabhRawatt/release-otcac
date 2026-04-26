const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export const fetchReleases = async () => {
  const res = await fetch(`${API_BASE_URL}/releases`);
  if (!res.ok) throw new Error('Failed to fetch releases');
  return res.json();
};

export const createRelease = async (data) => {
  const res = await fetch(`${API_BASE_URL}/releases`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create release');
  return res.json();
};

export const fetchRelease = async (id) => {
  const res = await fetch(`${API_BASE_URL}/releases/${id}`);
  if (!res.ok) throw new Error('Failed to fetch release');
  return res.json();
};

export const updateStep = async (id, stepId, completed) => {
  const res = await fetch(`${API_BASE_URL}/releases/${id}/steps`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stepId, completed }),
  });
  if (!res.ok) throw new Error('Failed to update step');
  return res.json();
};

export const updateInfo = async (id, additional_info) => {
  const res = await fetch(`${API_BASE_URL}/releases/${id}/info`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ additional_info }),
  });
  if (!res.ok) throw new Error('Failed to update info');
  return res.json();
};

export const updateRelease = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/releases/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update release');
  return res.json();
};

export const deleteRelease = async (id) => {
  const res = await fetch(`${API_BASE_URL}/releases/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete release');
  return;
};
