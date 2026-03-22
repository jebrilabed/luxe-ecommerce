import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="font-display text-8xl font-bold text-obsidian-100 dark:text-obsidian-800">404</p>
        <h1 className="font-display text-3xl font-bold text-obsidian-950 dark:text-white mt-4 mb-4">Page not found</h1>
        <p className="section-subtitle mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link href="/" className="btn-primary">Go Home</Link>
      </div>
    </div>
  );
}
