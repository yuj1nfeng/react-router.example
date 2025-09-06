const baseUrl = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:9999';

export async function post(url, data, options = {}) {
  const fn = fetch(baseUrl + url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(options.headers || {})
    },
    body: JSON.stringify(data),
    ...options
  });
  return await handle(fn);
}
export async function get(url, options = {}) {
  const fn = fetch(baseUrl + url, {
    method: 'GET',
    headers: { ...(options.headers || {}) },
    ...options
  });
  return await handle(fn);
}
export async function del(url, options = {}) {
  const fn = fetch(baseUrl + url, {
    method: 'DELETE',
    headers: { ...(options.headers || {}) },
    ...options
  });
  return await handle(fn);
}
export async function patch(url, data, options = {}) {
  const fn = fetch(baseUrl + url, {
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      ...(options.headers || {})
    },
    body: JSON.stringify(data),
    ...options
  });
  return await handle(fn);
}
export async function put(url, data, options = {}) {
  const fn = fetch(baseUrl + url, {
    method: 'PUT',
    headers: {
      'content-type': 'application/json',
      ...(options.headers || {})
    },
    body: JSON.stringify(data),
    ...options
  });
  return await handle(fn);
}

async function handle(fetch) {
  const response = await fetch;
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}
