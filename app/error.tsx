"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Foundation page error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center" id="main-content">
      <h1 className="text-3xl font-bold text-slate-900">Something went wrong</h1>
      <p className="mt-3 text-slate-600">
        Please try again. If the problem continues, contact the Foundation.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-slate-500">
          Reference: {error.digest}
        </p>
      )}
      <button
        className="mt-6 rounded-full bg-foundation-primary px-5 py-3 font-semibold text-white transition hover:opacity-90"
        onClick={() => reset()}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
