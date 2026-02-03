"use client";

/**
 * Single to-do row: title, checkbox (toggle), delete button (callbacks - localStorage)
 */
import { Todo } from "./TodoList";

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  function handleDelete() {
    if (confirm("Delete this task?")) onDelete();
  }

  return (
    <li className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white px-4 py-3.5 shadow-card hover:shadow-soft transition-shadow animate-fade-in group">
      <button
        type="button"
        onClick={onToggle}
        aria-label={todo.completed ? "Mark as not completed" : "Mark as completed"}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all ${
          todo.completed
            ? "bg-primary-500 border-primary-500 text-white"
            : "border-slate-300 hover:border-primary-300 text-transparent"
        } focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-2`}
      >
        {todo.completed && (
          <svg className="h-4 w-4 bg-blue-500 rounded-md" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-left font-medium text-slate-800 transition-colors ${
          todo.completed ? "line-through text-slate-500" : ""
        }`}
      >
        {todo.title}
      </span>
      <button
        type="button"
        onClick={handleDelete}
        aria-label="Delete task"
        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 opacity-60 group-hover:opacity-100 transition-all focus:outline-none focus:ring-2 focus:ring-red-200 focus:ring-offset-2"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
}
