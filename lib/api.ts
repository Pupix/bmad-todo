import type { Todo } from './types';

const API_BASE = '/api/todos';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  const json = await response.json();

  if (!json.success) {
    throw new Error(json.error?.message || `Request failed: ${response.statusText}`);
  }

  return json.data as T;
}

/** Client-side API helper for todo CRUD operations against the /api/todos endpoints. */
export const api = {
  async getTodos(sortBy = 'createdAt', order = 'desc', signal?: AbortSignal): Promise<Todo[]> {
    return request<Todo[]>(`${API_BASE}?sortBy=${sortBy}&order=${order}`, { signal });
  },

  async getTodo(id: string, signal?: AbortSignal): Promise<Todo> {
    return request<Todo>(`${API_BASE}/${id}`, { signal });
  },

  async createTodo(title: string, signal?: AbortSignal): Promise<Todo> {
    return request<Todo>(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
      signal,
    });
  },

  async updateTodo(id: string, data: { title?: string; completed?: boolean }, signal?: AbortSignal): Promise<Todo> {
    return request<Todo>(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal,
    });
  },

  async deleteTodo(id: string, signal?: AbortSignal): Promise<void> {
    const response = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', signal });
    const json = await response.json();
    if (!json.success) {
      throw new Error(json.error?.message || 'Failed to delete todo');
    }
  },
};
