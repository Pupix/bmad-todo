import { createTodoSchema, updateTodoSchema, querySchema, idSchema } from '../../lib/validation';

describe('createTodoSchema', () => {
  it('accepts valid title', () => {
    const result = createTodoSchema.safeParse({ title: 'Buy groceries' });
    expect(result.success).toBe(true);
  });

  it('rejects empty title', () => {
    const result = createTodoSchema.safeParse({ title: '' });
    expect(result.success).toBe(false);
  });

  it('rejects missing title', () => {
    const result = createTodoSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects title exceeding 255 characters', () => {
    const result = createTodoSchema.safeParse({ title: 'a'.repeat(256) });
    expect(result.success).toBe(false);
  });

  it('accepts title at exactly 255 characters', () => {
    const result = createTodoSchema.safeParse({ title: 'a'.repeat(255) });
    expect(result.success).toBe(true);
  });

  it('rejects extra fields (strict mode)', () => {
    const result = createTodoSchema.safeParse({ title: 'Test', completed: true });
    expect(result.success).toBe(false);
  });

  it('trims is not automatic — whitespace-only title passes min check', () => {
    const result = createTodoSchema.safeParse({ title: '   ' });
    expect(result.success).toBe(true);
  });

  it('rejects non-string title', () => {
    const result = createTodoSchema.safeParse({ title: 123 });
    expect(result.success).toBe(false);
  });

  it('rejects null title', () => {
    const result = createTodoSchema.safeParse({ title: null });
    expect(result.success).toBe(false);
  });
});

describe('updateTodoSchema', () => {
  it('accepts valid title update', () => {
    const result = updateTodoSchema.safeParse({ title: 'Updated' });
    expect(result.success).toBe(true);
  });

  it('accepts valid completed update', () => {
    const result = updateTodoSchema.safeParse({ completed: true });
    expect(result.success).toBe(true);
  });

  it('accepts both fields', () => {
    const result = updateTodoSchema.safeParse({ title: 'Updated', completed: false });
    expect(result.success).toBe(true);
  });

  it('accepts empty object (all optional)', () => {
    const result = updateTodoSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('rejects extra fields (strict mode)', () => {
    const result = updateTodoSchema.safeParse({ title: 'Test', id: '123' });
    expect(result.success).toBe(false);
  });

  it('rejects non-boolean completed', () => {
    const result = updateTodoSchema.safeParse({ completed: 'yes' });
    expect(result.success).toBe(false);
  });

  it('rejects title exceeding 255 characters', () => {
    const result = updateTodoSchema.safeParse({ title: 'a'.repeat(256) });
    expect(result.success).toBe(false);
  });
});

describe('querySchema', () => {
  it('provides defaults for empty input', () => {
    const result = querySchema.parse({});
    expect(result.sortBy).toBe('createdAt');
    expect(result.order).toBe('desc');
  });

  it('accepts valid sortBy values', () => {
    for (const sortBy of ['createdAt', 'title', 'completed']) {
      expect(querySchema.safeParse({ sortBy }).success).toBe(true);
    }
  });

  it('rejects invalid sortBy', () => {
    expect(querySchema.safeParse({ sortBy: 'invalid' }).success).toBe(false);
  });

  it('accepts asc and desc order', () => {
    expect(querySchema.safeParse({ order: 'asc' }).success).toBe(true);
    expect(querySchema.safeParse({ order: 'desc' }).success).toBe(true);
  });

  it('rejects invalid order', () => {
    expect(querySchema.safeParse({ order: 'random' }).success).toBe(false);
  });
});

describe('idSchema', () => {
  it('accepts valid UUID v4 string', () => {
    expect(idSchema.safeParse('550e8400-e29b-41d4-a716-446655440000').success).toBe(true);
  });

  it('rejects empty string', () => {
    expect(idSchema.safeParse('').success).toBe(false);
  });

  it('rejects non-UUID string', () => {
    expect(idSchema.safeParse('not-a-uuid').success).toBe(false);
  });

  it('rejects CUID-style string', () => {
    expect(idSchema.safeParse('clx1abc123').success).toBe(false);
  });
});
