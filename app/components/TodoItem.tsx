'use client';

import { useState } from 'react';
import type { Todo } from '../../lib/types';
import { formatDate } from '../../lib/utils';
import { useTodos } from '../../hooks/useTodos';

export interface TodoItemProps {
  todo: Todo;
}

/** Displays a single todo with inline editing, completion toggle, and delete actions. */
export function TodoItem({ todo }: TodoItemProps) {
  const { updateTodo, deleteTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggle = () => {
    updateTodo(todo.id, { completed: !todo.completed });
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(todo.title);
  };

  const handleSave = () => {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== todo.title) {
      updateTodo(todo.id, { title: trimmed });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(todo.title);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const formattedDate = formatDate(todo.createdAt);

  if (isEditing) {
    return (
      <li className="flex items-center gap-3 p-4 bg-surface dark:bg-surface-dark border border-primary dark:border-primary-dark rounded-default">
        <input
          type="checkbox"
          checked={todo.completed}
          disabled
          className="w-5 h-5 rounded-sm border-border text-primary cursor-not-allowed opacity-50"
          aria-label={`Toggle todo: ${todo.title}`}
        />

        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 px-2 py-1 text-sm bg-surface dark:bg-surface-input-dark border border-border dark:border-border-dark rounded-sm text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Edit todo title"
        />

        <button
          onClick={handleSave}
          className="px-2 py-1 text-xs bg-action-save dark:bg-action-save-dark text-action-save-text dark:text-action-save-text-dark hover:bg-action-save-hover dark:hover:bg-action-save-dark-hover rounded-sm transition-colors"
          aria-label="Save todo title"
        >
          Save
        </button>

        <button
          onClick={handleCancel}
          className="px-2 py-1 text-xs bg-action-cancel dark:bg-action-cancel-dark text-action-cancel-text dark:text-action-cancel-text-dark hover:bg-action-cancel-hover dark:hover:bg-action-cancel-dark-hover rounded-sm transition-colors"
          aria-label="Cancel editing"
        >
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className="flex items-center gap-3 p-4 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-default hover:shadow-md transition-shadow">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="w-5 h-5 rounded-sm border-border text-primary focus:ring-2 focus:ring-primary cursor-pointer"
        aria-label={`Toggle todo: ${todo.title}`}
      />

      <span
        onClick={handleEdit}
        className={`flex-1 text-sm cursor-pointer hover:bg-primary-light dark:hover:bg-primary-light-dark px-2 py-1 rounded transition-colors ${
          todo.completed
            ? 'line-through text-text-muted dark:text-text-muted-dark'
            : 'text-text dark:text-text-dark'
        }`}
      >
        {todo.title}
      </span>

      {formattedDate && (
        <span className="text-xs text-text-muted dark:text-text-muted-dark whitespace-nowrap">
          {formattedDate}
        </span>
      )}

      <button
        onClick={handleEdit}
        className="px-2 py-1 text-xs bg-action-edit dark:bg-action-edit-dark text-action-edit-text dark:text-action-edit-text-dark hover:bg-action-edit-hover dark:hover:bg-action-edit-dark-hover rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 dark:focus:ring-offset-surface-dark"
        aria-label={`Edit todo: ${todo.title}`}
      >
        Edit
      </button>

      <button
        onClick={handleDelete}
        className="px-2 py-1 text-xs bg-action-delete dark:bg-action-delete-dark text-action-delete-text dark:text-action-delete-text-dark hover:bg-action-delete-hover dark:hover:bg-action-delete-dark-hover rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-0 dark:focus:ring-offset-surface-dark"
        aria-label={`Delete todo: ${todo.title}`}
      >
        Delete
      </button>
    </li>
  );
}
