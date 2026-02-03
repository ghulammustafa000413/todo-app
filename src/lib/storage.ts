/**
 * localStorage keys and helpers for users, session, and todos
 * All data stays in the browser (no server/database).
 */

const USERS_KEY = "todo_app_users";
const SESSION_KEY = "todo_app_session";
const TODOS_KEY = "todo_app_todos";

export interface StoredUser {
  id: string;
  email: string;
  password: string; // hashed
  createdAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
}

export interface StoredTodo {
  id: string;
  title: string;
  completed: boolean;
  userId: string;
  createdAt: string;
}

export function getUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: StoredUser[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession(user: SessionUser | null): void {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function getTodos(): StoredTodo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos: StoredTodo[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}
