"use client";

import React, { useState, useMemo } from 'react';
import { useMatchData } from '@/hooks/useMatchData';
import { Match } from '@/types';
import { MatchCard } from './MatchCard';
import { LiveFeed } from './LiveFeed';
import { StatusIndicator } from './StatusIndicator';

interface Props {
    initialMatches: Match[];
}

export function MatchDashboard({ initialMatches }: Props) {
    const {
        matches,
        commentary,
        isCommentaryLoading,
        status,
        activeMatchId,
        watchMatch,
        unwatchMatch,
    } = useMatchData(initialMatches);

    const [currentPage, setCurrentPage] = useState(1);
    const matchesPerPage = 6; 
    const totalPages = Math.max(1, Math.ceil(matches.length / matchesPerPage));

    const safeCurrentPage = Math.min(currentPage, totalPages);


    const currentMatches = useMemo(() => {
        const startIndex = (safeCurrentPage - 1) * matchesPerPage;
        return matches.slice(startIndex, startIndex + matchesPerPage);
    }, [matches, safeCurrentPage]);
   
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-text-main">Current Matches</h2>
                    <StatusIndicator status={status} />
                </div>

                {matches.length === 0 ? (
                    <div className="p-10 text-center bg-surface border border-surface-hover rounded-[var(--radius-card)]">
                        <p className="text-text-muted">No matches available right now.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentMatches.map((match) => (
                                <MatchCard
                                    key={match.id}
                                    match={match}
                                    isActive={activeMatchId == match.id}
                                    onWatch={watchMatch}
                                    onUnwatch={unwatchMatch}
                                />
                            ))}
                        </div>

                        {matches.length > matchesPerPage && (
                            <div className="flex items-center justify-between pt-4 border-t border-surface-hover">
                                <span className="text-sm font-medium text-text-muted">
                                    Page {safeCurrentPage} of {totalPages}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(Math.max(1, safeCurrentPage - 1))}
                                        disabled={safeCurrentPage === 1}
                                        className="px-4 py-2 rounded-lg text-sm font-bold bg-surface border border-surface-hover hover:border-text-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Prev
                                    </button>
                                    <button
                                        onClick={() => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1))}
                                        disabled={safeCurrentPage === totalPages}
                                        className="px-4 py-2 rounded-lg text-sm font-bold bg-surface border border-surface-hover hover:border-text-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <aside className="lg:col-span-1 h-[500px] lg:h-[calc(100vh-140px)] lg:sticky lg:top-8">
                <LiveFeed
                    messages={commentary}
                    isActive={!!activeMatchId}
                    isLoading={isCommentaryLoading}
                />
            </aside>
        </div>
    );
}