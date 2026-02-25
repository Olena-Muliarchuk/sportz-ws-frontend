import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-4">
            <h2 className="text-4xl font-black text-accent mb-4">404</h2>
            <p className="text-xl text-text-main mb-6">Page not found</p>
            <Link href="/" className="px-6 py-2 bg-surface border border-surface-hover rounded-full text-text-main hover:border-accent transition-all">
                Return Home
            </Link>
        </div>
    );
}