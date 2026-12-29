const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong with the request');
  }
  return data;
};

export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const getAllItems = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.search) params.append('search', filters.search);
  if (filters.reportType && filters.reportType !== 'All') {
    params.append('reportType', filters.reportType);
  }
  if (filters.category && filters.category !== 'All') {
    params.append('category', filters.category);
  }

  const queryString = params.toString();
  const url = queryString
    ? `${API_BASE_URL}/items?${queryString}`
    : `${API_BASE_URL}/items`;

  const response = await fetch(url);
  return handleResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(response);
};

export const updateItem = async (id, updates) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
