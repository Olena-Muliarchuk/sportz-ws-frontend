"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("App Error:", error);
    }, [error]);

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="bg-surface border border-red-500/50 p-8 rounded-[var(--radius-card)] max-w-md w-full text-center">
                <h2 className="text-xl font-bold text-red-400 mb-4">Something went wrong!</h2>

                <p className="text-text-muted mb-6">
                    We encountered an unexpected issue while loading the dashboard.
                </p>

                <button
                    onClick={() => reset()}
                    className="bg-accent text-background px-6 py-2 rounded-full font-bold hover:bg-accent/90 transition-all focus:ring-2 focus:ring-accent focus:outline-none"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}