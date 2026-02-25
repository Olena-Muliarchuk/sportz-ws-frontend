# Sportz Frontend (Next.js Edition)

A cutting-edge, real-time sports dashboard built with **Next.js 16** and **React 19**. This application provides live score updates and commentary feeds using a hybrid architecture of Server-Side Rendering (SSR) and WebSockets.

> **Architecture Note**: While inspired by the JavaScript Mastery real-time concept, this version has been completely re-engineered from the ground up to leverage the **Next.js App Router**, **Tailwind CSS v4**, and advanced React 19 features like the **React Compiler** and optimized `useCallback` patterns.

## Key Features

* **Hybrid Data Fetching**: Initial match data is fetched on the server (SSR) for instant loading and SEO, while subsequent updates are delivered via WebSockets.
* **Real-time Synchronization**: Live scores and commentary are pushed instantly to the UI without page refreshes.
* **Resilient WebSockets**: Implementation includes exponential backoff for reconnection, subscription management by "rooms" (Match IDs), and state synchronization after network drops.
* **Optimized Performance**: Zero "cascading renders" by using derived state for features like pagination.

## 🛠️ Tech Stack

* **Framework**: Next.js 16 (App Router)
* **Library**: React 19
* **Styling**: Tailwind CSS v4
* **Icons**: Lucide React
* **Real-time**: Native WebSocket API with custom hooks

## Project Structure

* `src/app`: Contains the core routing, SSR logic in `page.tsx`, and global layouts.
* `src/components`: Pure UI and logic-heavy components like `MatchCard`, `LiveFeed`, and `MatchDashboard`.
* `src/hooks`: Custom logic for WebSocket orchestration (`useWebSocket`) and match data state management (`useMatchData`).
* `src/services`: API abstraction layer for interacting with the REST backend.

## Getting Started

### 1. Installation
```bash
npm install

```

### 2. Environment Setup

Create a `.env` file in the root:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WS_BASE_URL=ws://localhost:8000/ws

```

### 3. Run Development Server

```bash
npm run dev

```

## Engineering Highlights

### Resilient Reconnection

The `useWebSocket` hook implements an exponential backoff strategy. If the connection to the Render backend drops, the client attempts to reconnect at increasing intervals (1s, 2s, 4s... up to 30s). Upon successful reconnection, it automatically re-subscribes to active match feeds and fetches missed data via REST to ensure no events are lost.

### Hydration Safety

To handle real-time timestamps across different server/client timezones, components utilize `suppressHydrationWarning` and safe date parsing to prevent React hydration mismatches.

##  Acknowledgments

Project concept inspired by **JavaScript Mastery**[JavaScript Mastery](https://www.youtube.com/@javascriptmastery). Re-designed and re-implemented as a modern Next.js 16 application with custom real-time hooks and a unique visual identity.

---

*Built with React 19 & Next.js 16.*

