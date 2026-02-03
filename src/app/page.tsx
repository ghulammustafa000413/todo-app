/**
 * Landing page - shows CTA or "Welcome back" + dashboard link based on auth (localStorage)
 */
"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  if (user) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-subtle">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 shadow-soft">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
            Welcome back, {user.email}
          </h1>
          <p className="text-slate-600 max-w-sm">
            Your tasks are waiting. Pick up where you left off.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 bg-blue-500 py-3.5 text-white font-semibold shadow-soft hover:bg-primary-700 transition-all duration-200 hover:shadow-glow hover:-translate-y-0.5"
          >
            Go to Dashboard
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center px-4 py-16 bg-gradient-subtle overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-lg w-full text-center space-y-10 relative animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-card text-primary-600 border border-primary-100/50">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 tracking-tight">
            Get things done
          </h1>
          <p className="text-slate-600 text-lg max-w-md mx-auto leading-relaxed">
            Organize your tasks with clarity. Sign in or create an account to start.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl border-2 border-primary-200 bg-white px-6 py-3.5 text-primary-700 font-semibold hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 shadow-card"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex bg-blue-500 items-center justify-center rounded-xl bg-primary-600 px-6 py-3.5 text-white font-semibold shadow-soft hover:bg-primary-700 transition-all duration-200 hover:shadow-glow hover:-translate-y-0.5"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
