import React from 'react';
import { Match } from '@/types';

interface MatchCardProps {
    match: Match;
    isActive: boolean;
    onWatch: (id: string | number) => void;
    onUnwatch: (id: string | number) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, isActive, onWatch, onUnwatch }) => {
    const isLive = match.status?.toLowerCase() === 'live';

    const handleCardClick = () => {
        if (isActive) {
            onUnwatch(match.id);
        } else {
            onWatch(match.id);
        }
    };

    return (
        <div
            onClick={handleCardClick}
            className={`
                group relative p-5 rounded-[var(--radius-card)] bg-surface border transition-all duration-200 cursor-pointer
                ${isActive ? 'border-accent shadow-[0_0_15px_rgba(6,182,212,0.1)]' : 'border-surface-hover hover:border-text-muted/50 hover:bg-surface-hover/30'}
            `}
        >
            <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted bg-background rounded-full px-2 py-0.5">
                    {match.sport}
                </span>
                <div className="flex items-center gap-2">
                    {isLive && (
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-live"></span>
                        </span>
                    )}
                    <span className={`text-sm font-medium ${isLive ? 'text-live' : 'text-text-muted'}`}>
                        {match.status?.toUpperCase() || 'UNKNOWN'}
                    </span>
                </div>
            </div>

            <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between items-center gap-4">
                    <span className="font-bold text-lg text-text-main truncate flex-1" title={match.homeTeam}>
                        {match.homeTeam}
                    </span>
                    <span className="font-bold text-2xl text-text-main bg-background rounded-lg px-3 py-1 min-w-[3rem] text-center shrink-0">
                        {match.homeScore ?? '-'}
                    </span>
                </div>
                <div className="flex justify-between items-center gap-4">
                    <span className="font-bold text-lg text-text-main truncate flex-1" title={match.awayTeam}>
                        {match.awayTeam}
                    </span>
                    <span className="font-bold text-2xl text-text-main bg-background rounded-lg px-3 py-1 min-w-[3rem] text-center shrink-0">
                        {match.awayScore ?? '-'}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-surface-hover">
                <span suppressHydrationWarning className="text-xs text-text-muted">
                    {match.startTime ? new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                </span>
                <div className="flex items-center gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleCardClick();
                        }}
                        className={`
                            px-4 py-2 rounded-full font-bold text-sm transition-all
                            ${isActive
                                ? 'bg-surface-hover text-text-main border border-accent/50'
                                : 'bg-accent text-background group-hover:bg-accent/90'
                            }
                        `}
                    >
                        {isActive ? 'Close' : 'Watch Live'}
                    </button>
                </div>
            </div>
        </div>
    );
};