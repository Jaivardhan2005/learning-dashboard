"use client";

import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="dashboard-shell">
      <div className="error-container">
        <AlertTriangle size={48} className="error-container__icon" />
        <h2 className="error-container__title">Something went wrong</h2>
        <p className="error-container__message">
          {error.message || "We couldn't load your dashboard data. Please check your connection and try again."}
        </p>
        <button className="error-container__button" onClick={reset}>
          Try Again
        </button>
      </div>
    </main>
  );
}
