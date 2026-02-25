import React from 'react';
import { ConnectionStatus } from '@/types';

interface StatusIndicatorProps {
    status: ConnectionStatus;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
    const getConfig = () => {
        switch (status) {
            case 'connected':
                return { color: 'bg-green-500', text: 'Live Connected' };
            case 'connecting':
                return { color: 'bg-yellow-500', text: 'Connecting...' };
            case 'reconnecting':
                return { color: 'bg-orange-500', text: 'Reconnecting...' };
            case 'error':
                return { color: 'bg-red-500', text: 'Live Updates Unavailable' };
            default:
                return { color: 'bg-gray-500', text: 'Offline' };
        }
    };

    const config = getConfig();

    const isAnimating = status === 'connecting' || status === 'reconnecting';

    return (
        <div
            className="flex items-center gap-2 bg-surface px-3 py-1.5 rounded-lg border border-surface-hover"
            role="status"
            aria-live="polite"
        >
            <div className={`w-2.5 h-2.5 rounded-full ${config.color} ${isAnimating ? 'animate-pulse' : ''}`} />
            <span className="text-xs font-bold uppercase tracking-wide text-text-muted">
                {config.text}
            </span>
        </div>
    );
};