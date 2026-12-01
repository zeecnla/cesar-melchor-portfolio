import Link from 'next/link';
import CurrentYear from '@/components/CurrentYear';
import MetaPixel from '@/components/MetaPixel';

/** Minimal layout for paid-traffic landing pages: no main site navigation. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 py-5">
        <div className="max-w-6xl mx-auto flex items-center gap-2">
          <span
            className="w-8 h-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-white font-bold text-sm">CM</span>
          </span>
          <span className="font-display font-bold text-xl text-neutral-800">Cesar Melchor</span>
        </div>
      </header>

      <main id="main" className="flex-grow">
        {children}
      </main>

      <footer className="bg-neutral-900 text-neutral-300 text-sm px-4 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © <CurrentYear /> Cesar Melchor · Los Angeles, CA
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </footer>

      <MetaPixel />
    </div>
  );
}
