"use client";

/**
 * Form to add a new to-do (title only) - uses callback from parent (localStorage)
 */
import { useState } from "react";

interface AddTodoFormProps {
  onAdd: (title: string) => void;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const title = (form.elements.namedItem("title") as HTMLInputElement)?.value?.trim();
    if (!title) {
      setError("Task title is required.");
      return;
    }
    onAdd(title);
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
        <input
          type="text"
          name="title"
          placeholder="What do you need to do?"
          required
          maxLength={200}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 shadow-card focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-colors"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-500 bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 shadow-soft hover:shadow-glow shrink-0"
        >
          Add task
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </form>
  );
}
