const api = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function authRequest(action, body) {
  const response = await fetch(`${api}/auth/${action}`, {
    method: action === 'me' ? 'GET' : 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || 'Authentication failed.');
  }
}
