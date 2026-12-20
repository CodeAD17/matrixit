import Link from 'next/link';
import { MatrixLogo } from '@/components/MatrixLogo';

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-canvas px-6 text-center text-ink">
      <MatrixLogo tone="dark" showDescriptor />
      <p className="mt-10 font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-secondary">
        The page you requested does not exist or has moved. Return to the main Matrix IT Solutions site to browse services or contact our Lucknow office.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-[4px] bg-navy-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
      >
        Back to home
      </Link>
    </main>
  );
}
