"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export function HomeContent() {
  const { user } = useAuth();

  if (user) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50">
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome back, {user.email}
          </h1>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-slate-800 px-6 py-3 text-white font-medium hover:bg-slate-700 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-8">
        <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
          To-Do App
        </h1>
        <p className="text-slate-600 text-lg">
          Organize your tasks. Sign in or create an account to get started.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-lg border-2 border-slate-800 px-6 py-3 text-slate-800 font-medium hover:bg-slate-100 transition"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-lg bg-slate-800 px-6 py-3 text-white font-medium hover:bg-slate-700 transition"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
