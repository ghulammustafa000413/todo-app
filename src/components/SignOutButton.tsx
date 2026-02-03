"use client";

/**
 * Sign out - clears session from AuthContext (localStorage)
 * Shows confirmation dialog before signing out.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export function SignOutButton() {
  const router = useRouter();
  const { logout } = useAuth();
  const [showDialog, setShowDialog] = useState(false);

  function handleSignOutClick() {
    setShowDialog(true);
  }

  function handleConfirm() {
    setShowDialog(false);
    logout();
    router.push("/");
    router.refresh();
  }

  function handleCancel() {
    setShowDialog(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleSignOutClick}
        className="rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-100 hover:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 transition-all"
      >
        Sign out
      </button>

      {showDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
          aria-labelledby="signout-dialog-title"
          onClick={handleCancel}
        >
          <div
            className="w-full max-w-sm mt-60 rounded-2xl bg-white p-6 shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="signout-dialog-title" className="text-lg  font-bold text-slate-800">
              Sign out
            </h2>
            <p className="mt-2 text-slate-600">
              Are you sure you want to sign out?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 rounded-xl  border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 rounded-xl bg-gradient-to-r bg-red-500 from-primary-500 to-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:from-primary-600 hover:to-primary-800 transition-all shadow-soft"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
