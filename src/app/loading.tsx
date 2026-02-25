export default function Loading() {
    return (
        <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col items-center justify-center text-text-main">
            <div className="w-12 h-12 border-4 border-surface-hover border-t-accent rounded-full animate-spin mb-4"></div>
            <h2 className="text-xl font-bold">Waking up the server...</h2>
            <p className="text-text-muted text-sm mt-2">This might take a few seconds</p>
        </div>
    );
}