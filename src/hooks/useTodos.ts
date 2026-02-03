"use client";

/**
 * Todos for the current user from localStorage
 * Returns list and actions: add, toggle, delete
 */
import { useCallback, useEffect, useState } from "react";
import { getTodos, saveTodos, type StoredTodo } from "@/lib/storage";

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export function useTodos(userId: string | null) {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    if (!userId) {
      setTodos([]);
      return;
    }
    const stored = getTodos()
      .filter((t) => t.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setTodos(
      stored.map((t) => ({
        id: t.id,
        title: t.title,
        completed: t.completed,
        createdAt: t.createdAt,
      }))
    );
  }, [userId]);

  const persist = useCallback((updated: StoredTodo[]) => {
    saveTodos(updated);
    if (userId) {
      const mine = updated
        .filter((t) => t.userId === userId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setTodos(
        mine.map((t) => ({
          id: t.id,
          title: t.title,
          completed: t.completed,
          createdAt: t.createdAt,
        }))
      );
    }
  }, [userId]);

  const addTodo = useCallback(
    (title: string) => {
      if (!userId) return;
      const trimmed = title.trim();
      if (!trimmed) return;
      const all = getTodos();
      const newTodo: StoredTodo = {
        id: generateId(),
        title: trimmed,
        completed: false,
        userId,
        createdAt: new Date().toISOString(),
      };
      persist([...all, newTodo]);
    },
    [userId, persist]
  );

  const toggleTodo = useCallback(
    (todoId: string) => {
      const all = getTodos();
      const updated = all.map((t) =>
        t.id === todoId && t.userId === userId ? { ...t, completed: !t.completed } : t
      );
      persist(updated);
    },
    [userId, persist]
  );

  const deleteTodo = useCallback(
    (todoId: string) => {
      const all = getTodos().filter((t) => !(t.id === todoId && t.userId === userId));
      persist(all);
    },
    [userId, persist]
  );

  return { todos, addTodo, toggleTodo, deleteTodo };
}
