import { api } from './api';

const mockFetch = jest.fn();
global.fetch = mockFetch;

function mockSuccess<T>(data: T, status = 200) {
  mockFetch.mockResolvedValueOnce({
    json: async () => ({ data, success: true }),
    status,
  });
}

function mockError(message: string, code: string, status = 400) {
  mockFetch.mockResolvedValueOnce({
    json: async () => ({ error: { message, code }, success: false }),
    status,
    statusText: 'Bad Request',
  });
}

describe('api client', () => {
  beforeEach(() => mockFetch.mockClear());

  describe('getTodos', () => {
    it('fetches todos with default params', async () => {
      mockSuccess([{ id: '550e8400-e29b-41d4-a716-446655440000', title: 'Test' }]);
      const result = await api.getTodos();
      expect(result).toEqual([{ id: '550e8400-e29b-41d4-a716-446655440000', title: 'Test' }]);
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/todos?sortBy=createdAt&order=desc',
        { signal: undefined }
      );
    });

    it('passes custom sort params', async () => {
      mockSuccess([]);
      await api.getTodos('title', 'asc');
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/todos?sortBy=title&order=asc',
        { signal: undefined }
      );
    });

    it('throws on API error', async () => {
      mockError('Server error', 'INTERNAL_ERROR', 500);
      await expect(api.getTodos()).rejects.toThrow('Server error');
    });

    it('passes abort signal', async () => {
      const controller = new AbortController();
      mockSuccess([]);
      await api.getTodos('createdAt', 'desc', controller.signal);
      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        { signal: controller.signal }
      );
    });
  });

  describe('getTodo', () => {
    it('fetches a single todo', async () => {
      mockSuccess({ id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', title: 'Test' });
      const result = await api.getTodo('6ba7b810-9dad-11d1-80b4-00c04fd430c8');
      expect(result).toEqual({ id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', title: 'Test' });
      expect(mockFetch).toHaveBeenCalledWith('/api/todos/6ba7b810-9dad-11d1-80b4-00c04fd430c8', { signal: undefined });
    });

    it('throws on not found', async () => {
      mockError('Todo not found', 'NOT_FOUND', 404);
      await expect(api.getTodo('missing')).rejects.toThrow('Todo not found');
    });
  });

  describe('createTodo', () => {
    it('sends POST with title', async () => {
      mockSuccess({ id: 'new', title: 'Buy milk' });
      const result = await api.createTodo('Buy milk');
      expect(result).toEqual({ id: 'new', title: 'Buy milk' });
      expect(mockFetch).toHaveBeenCalledWith('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Buy milk' }),
        signal: undefined,
      });
    });

    it('throws on validation error', async () => {
      mockError('Validation error', 'VALIDATION_ERROR');
      await expect(api.createTodo('')).rejects.toThrow('Validation error');
    });
  });

  describe('updateTodo', () => {
    it('sends PUT with data', async () => {
      mockSuccess({ id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', title: 'Updated', completed: true });
      const result = await api.updateTodo('6ba7b810-9dad-11d1-80b4-00c04fd430c8', { completed: true });
      expect(result).toEqual({ id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', title: 'Updated', completed: true });
      expect(mockFetch).toHaveBeenCalledWith('/api/todos/6ba7b810-9dad-11d1-80b4-00c04fd430c8', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: true }),
        signal: undefined,
      });
    });
  });

  describe('deleteTodo', () => {
    it('sends DELETE request', async () => {
      mockFetch.mockResolvedValueOnce({
        json: async () => ({ data: { message: 'Deleted' }, success: true }),
      });
      await api.deleteTodo('6ba7b810-9dad-11d1-80b4-00c04fd430c8');
      expect(mockFetch).toHaveBeenCalledWith('/api/todos/6ba7b810-9dad-11d1-80b4-00c04fd430c8', {
        method: 'DELETE',
        signal: undefined,
      });
    });

    it('throws on API error', async () => {
      mockFetch.mockResolvedValueOnce({
        json: async () => ({ error: { message: 'Not found' }, success: false }),
      });
      await expect(api.deleteTodo('missing')).rejects.toThrow('Not found');
    });
  });
});
