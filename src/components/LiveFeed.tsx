import React from 'react';
import { Commentary } from '@/types';

interface LiveFeedProps {
    messages: Commentary[];
    isActive: boolean;
    isLoading?: boolean;
}

export const LiveFeed: React.FC<LiveFeedProps> = ({ messages, isActive, isLoading }) => {
    if (!isActive) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-surface border border-surface-hover rounded-[var(--radius-card)]">
                <h3 className="font-bold text-xl mb-2 text-text-main">No Match Selected</h3>
                <p className="text-text-muted max-w-xs">Select a match to view live commentary</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-surface border border-surface-hover rounded-[var(--radius-card)] overflow-hidden">
            <div className="p-4 border-b border-surface-hover flex justify-between items-center">
                <h3 className="font-bold text-lg text-text-main">Live Commentary</h3>
            </div>

            <div
                className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
                aria-live="polite"
                aria-atomic="false"
            >
                {isLoading ? (
                    <div className="text-center py-10 text-text-muted italic">Loading commentary...</div>
                ) : messages.length === 0 ? (
                    <div className="text-center py-10 text-text-muted italic">Waiting for updates...</div>
                ) : (
                    messages.map((msg, index) => (
                        <div key={msg.id} className="flex gap-3">

                            <div className="flex flex-col items-center gap-1 mt-1 shrink-0">
                                <div className="w-2 h-2 rounded-full bg-accent shrink-0"></div>
                                {index !== messages.length - 1 && (
                                    <div className="w-0.5 h-full bg-surface-hover"></div>
                                )}
                            </div>

                            <div className="pb-4 flex-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted mb-1">
                                    <span suppressHydrationWarning>
                                        {new Date(msg.createdAt || new Date()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                    {msg.minute && <span className="px-2 py-0.5 bg-background rounded-full">{msg.minute}</span>}
                                    {msg.eventType && <span className="px-2 py-0.5 bg-accent/20 text-accent rounded-full">{msg.eventType}</span>}
                                </div>

                                {(msg.actor || msg.team) && (
                                    <div className="text-xs font-semibold text-text-main mb-1">
                                        {[msg.actor, msg.team].filter(Boolean).join(' · ')}
                                    </div>
                                )}

                                <p className="text-sm text-text-main bg-background p-3 rounded-xl rounded-tl-none border border-surface-hover break-words">
                                    {msg.message}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};