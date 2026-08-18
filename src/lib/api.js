const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const tokenStore = {
  getAccess: () => localStorage.getItem('kilimo_access_token'),
  getRefresh: () => localStorage.getItem('kilimo_refresh_token'),

  set: ({ access, refresh }) => {
    if (access) localStorage.setItem('kilimo_access_token', access);
    if (refresh) localStorage.setItem('kilimo_refresh_token', refresh);
  },
  clear: () => {
    localStorage.removeItem('kilimo_access_token');
    localStorage.removeItem('kilimo_refresh_token');
  },
};


const errorMessage = (data) => {
  if (!data) return 'Something went wrong. Please try again.';
  if (typeof data.detail === 'string') return data.detail;
  const first = Object.values(data).flat().find(Boolean);
  return typeof first === 'string' ? first : 'Please check the form and try again.';
};

async function refreshAccessToken() {
  const refresh = tokenStore.getRefresh();

  if (!refresh) return false;
  const response = await fetch
    (`${API_URL}/auth/refresh/`,
      {
        method: 'POST', headers:
          { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh })
      });

  if (!response.ok) return false;
  tokenStore.set(await response.json());
  return true;
}

export async function api(path, options = {}, retry = true) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const access = tokenStore.getAccess();
  if (access) headers.Authorization = `Bearer ${access}`;
  let response;
  try {
    response = await fetch(`${API_URL}${path}`,
      { ...options, headers });
  }
  catch { throw new Error('Unable to reach the server. Check your internet connection and try again.'); }

  if (response.status === 401 && retry && await refreshAccessToken())
    return api(path, options, false);
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) tokenStore.clear();
    throw new Error(errorMessage(data));
  }
  return data;
}

export { tokenStore };
