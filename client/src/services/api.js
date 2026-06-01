const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

const getAuthHeaders = () => {
  const token = window.localStorage.getItem('auth_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const handleResponse = async (response) => {
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const error = payload?.message || response.statusText || 'Unknown error';
    throw new Error(error);
  }
  return payload;
};

export const registerRequest = async ({ name, email, password }) => {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  });
  return handleResponse(response);
};

export const loginRequest = async ({ email, password }) => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  return handleResponse(response);
};

export const fetchProfile = async () => {
  const response = await fetch(`${API_BASE}/auth/me`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    }
  });
  return handleResponse(response);
};

export const fetchExpenses = async () => {
  const response = await fetch(`${API_BASE}/expenses`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    }
  });
  return handleResponse(response);
};

export const fetchBudgets = async (month) => {
  const url = new URL(`${API_BASE}/budgets`, window.location.origin);
  if (month) url.searchParams.set('month', month);
  const response = await fetch(url.toString(), {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    }
  });
  return handleResponse(response);
};

export const fetchInsights = async () => {
  const response = await fetch(`${API_BASE}/expenses/insights`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    }
  });
  return handleResponse(response);
};

export const seedSampleData = async () => {
  const response = await fetch(`${API_BASE}/auth/seed-sample`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    }
  });
  return handleResponse(response);
};

export const demoLogin = async () => {
  const response = await fetch(`${API_BASE}/auth/demo`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return handleResponse(response);
};
