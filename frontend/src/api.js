const BASE_URL = '/api/tasks';

// A thin wrapper around fetch that throws on non-OK responses
// and returns parsed JSON otherwise.
async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }

  // DELETE may return a body, but guard against empty responses anyway
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export function fetchTasks() {
  return request(BASE_URL);
}

export function createTask(task) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(task),
  });
}

export function updateTask(id, updates) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export function toggleTask(id) {
  return request(`${BASE_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
}

export function deleteTask(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
