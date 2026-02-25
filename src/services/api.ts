import { API_BASE_URL } from "@/lib/constants";
import { CommentaryResponse, MatchResponse } from "@/types";

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        return response.json();
    } else {
        throw new Error("Invalid response from server: Expected JSON");
    }
};

const buildUrl = (path: string) => {
    const cleanBaseUrl = API_BASE_URL.replace(/\/$/, "");
    return `${cleanBaseUrl}${path}`;
};

export const fetchMatches = async (
    limit = 50,
    options?: RequestInit
): Promise<MatchResponse> => {
    const response = await fetch(buildUrl(`/matches?limit=${limit}`), options);
    return handleResponse(response);
};

export const fetchMatchCommentary = async (
    matchId: string | number,
    limit = 100,
    options?: RequestInit
): Promise<CommentaryResponse> => {
    const response = await fetch(
        buildUrl(`/matches/${matchId}/commentary?limit=${limit}`),
        options
    );
    return handleResponse(response);
};