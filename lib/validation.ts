import { z } from 'zod';

/** Zod schema for validating the request body when creating a new todo. */
export const createTodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
}).strict();

/** Zod schema for validating the request body when updating an existing todo. */
export const updateTodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters').optional(),
  completed: z.boolean().optional(),
}).strict();

/** Zod schema for validating sort/order query parameters on the todo list endpoint. */
export const querySchema = z.object({
  sortBy: z.enum(['createdAt', 'title', 'completed']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
});

/** Zod schema for validating a UUID v4 todo ID path parameter. */
export const idSchema = z.string().uuid('ID must be a valid UUID');
