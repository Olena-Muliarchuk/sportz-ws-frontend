const DEFAULT_API_BASE_URL = "http://localhost:8000";
const DEFAULT_WS_BASE_URL = "ws://localhost:8000/ws";

const cleanUrl = (url: string) => url.replace(/\/$/, "");

export const API_BASE_URL = cleanUrl(
    process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL
);

export const WS_BASE_URL = cleanUrl(
    process.env.NEXT_PUBLIC_WS_BASE_URL || DEFAULT_WS_BASE_URL
);

export const MAX_RECONNECT_DELAY = 30000;
export const INITIAL_RECONNECT_DELAY = 1000;