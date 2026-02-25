"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchMatchCommentary, fetchMatches } from "../services/api";
import { Commentary, Match, WSMessage } from "../types";
import { useWebSocket } from "./useWebSocket";

interface UseMatchData {
    matches: Match[];
    isLoading: boolean;
    error: string | null;
    commentary: Commentary[];
    isCommentaryLoading: boolean;
    wsError: string | null;
    status: ReturnType<typeof useWebSocket>["status"];
    activeMatchId: string | number | null;
    watchMatch: (id: string | number) => void;
    unwatchMatch: (id: string | number) => void;
    reloadMatches: () => void;
}

export const useMatchData = (initialMatches: Match[] = []): UseMatchData => {
    const [matches, setMatches] = useState<Match[]>(initialMatches);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [commentary, setCommentary] = useState<Commentary[]>([]);
    const [isCommentaryLoading, setIsCommentaryLoading] = useState(false);
    const [wsError, setWsError] = useState<string | null>(null);
    const [activeMatchId, setActiveMatchId] = useState<string | number | null>(null);

    const latestMatchIdRef = useRef<string | number | null>(null);
    const subscribedMatchIdsRef = useRef(new Set<string>());

    const handleWSMessage = useCallback((msg: WSMessage) => {
        switch (msg.type) {
            case "match_created":
                setMatches((prev) => {
                    if (prev.some(m => String(m.id) === String(msg.data.id))) {
                        return prev;
                    }
                    return [msg.data, ...prev];
                });
                break;
            case "score_update":
                if (!subscribedMatchIdsRef.current.has(String(msg.matchId))) return;
                setMatches((prevMatches) =>
                    prevMatches.map((m) =>
                        m.id == msg.matchId
                            ? {
                                ...m,
                                homeScore: msg.data.homeScore,
                                awayScore: msg.data.awayScore,
                                status: msg.data.status || m.status,
                            }
                            : m
                    )
                );
                break;
            case "commentary":
                if (latestMatchIdRef.current == null || msg.data.matchId != latestMatchIdRef.current) return;
                const normalized = {
                    ...msg.data,
                    createdAt: msg.data.createdAt ?? new Date().toISOString(),
                };
                setCommentary((prev) => [normalized, ...prev]);
                break;
            case "error":
                setWsError(`${msg.code}: ${msg.message}`);
                break;
        }
    }, []);

    const { status, connectGlobal, subscribeMatch, unsubscribeMatch } = useWebSocket(handleWSMessage);

    const loadMatches = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchMatches(50);
            setMatches(data.data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load matches");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        connectGlobal();
    }, [connectGlobal]);

    const prevStatusRef = useRef<ReturnType<typeof useWebSocket>["status"]>('disconnected');

    useEffect(() => {
        if (prevStatusRef.current === 'reconnecting' && status === 'connected') {
            console.log("[useMatchData] Connection restored. Refetching stale data...");

            loadMatches();

            if (activeMatchId != null) {
                fetchMatchCommentary(activeMatchId)
                    .then((data) => {
                        if (latestMatchIdRef.current == activeMatchId) {
                            setCommentary(data.data || []);
                        }
                    })
                    .catch(console.error);
            }
        }
        prevStatusRef.current = status;
    }, [status, loadMatches, activeMatchId]);

    useEffect(() => {
        latestMatchIdRef.current = activeMatchId;
    }, [activeMatchId]);

    const watchMatch = useCallback((id: string | number) => {
        setCommentary([]);
        setIsCommentaryLoading(true);
        setWsError(null);
        latestMatchIdRef.current = id;

        if (activeMatchId != null && activeMatchId != id) {
            subscribedMatchIdsRef.current.delete(String(activeMatchId));
            unsubscribeMatch(activeMatchId);
        }

        setActiveMatchId(id);
        subscribedMatchIdsRef.current.add(String(id));
        subscribeMatch(id);

        fetchMatchCommentary(id)
            .then((data) => {
                if (latestMatchIdRef.current == id) setCommentary(data.data || []);
            })
            .catch(() => {
                if (latestMatchIdRef.current == id) setCommentary([]);
            })
            .finally(() => {
                if (latestMatchIdRef.current == id) setIsCommentaryLoading(false);
            });
    }, [activeMatchId, subscribeMatch, unsubscribeMatch]);

    const unwatchMatch = useCallback((id: string | number) => {
        unsubscribeMatch(id);
        subscribedMatchIdsRef.current.delete(String(id));
        if (activeMatchId == id) {
            setActiveMatchId(null);
            latestMatchIdRef.current = null;
            setCommentary([]);
        }
    }, [activeMatchId, unsubscribeMatch]);

    return {
        matches, isLoading, error, commentary, isCommentaryLoading,
        wsError, status, activeMatchId, watchMatch, unwatchMatch, reloadMatches: loadMatches,
    };
};