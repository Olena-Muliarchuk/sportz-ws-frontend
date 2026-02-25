import { MatchDashboard } from '@/components/MatchDashboard';
import { fetchMatches } from '@/services/api';

export default async function Home() {
    const initialData = await fetchMatches(50, {
        cache: 'no-store'
    });

    const safeMatches = initialData?.data || [];

    return (
        <main className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-surface rounded-[var(--radius-card)] p-6 border border-surface-hover">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight text-text-main mb-1">
                            Sportz Live
                        </h1>
                        <p className="text-sm font-medium text-text-muted">Real-time match dashboard</p>
                    </div>
                </header>

                <MatchDashboard initialMatches={safeMatches} />
            </div>
        </main>
    );
}
