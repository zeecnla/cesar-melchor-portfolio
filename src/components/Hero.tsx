import { CalendarDays, ArrowDown } from 'lucide-react';
import { bookingLinkProps, HERO_SUBHEADLINE, TRUST_LINE } from '@/lib/site';

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
      aria-labelledby="hero-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50" aria-hidden="true" />
      <div className="absolute top-24 left-6 w-20 h-20 bg-primary-200 rounded-full opacity-20 motion-safe:animate-float" aria-hidden="true" />
      <div className="absolute top-44 right-8 w-16 h-16 bg-secondary-200 rounded-full opacity-20 motion-safe:animate-float animation-delay-600" aria-hidden="true" />
      <div className="absolute bottom-16 left-1/4 w-12 h-12 bg-accent-200 rounded-full opacity-20 motion-safe:animate-float animation-delay-400" aria-hidden="true" />

      <div className="container-custom relative z-10 px-4">
        <div className="text-center max-w-4xl mx-auto">
          <p className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium mb-6">
            Cesar Melchor · Freelance developer · Los Angeles &amp; remote
          </p>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance"
          >
            <span className="gradient-text">Custom business software</span>{' '}
            <span className="text-neutral-800">and workflow automation</span>
          </h1>

          <p className="text-lg sm:text-xl text-neutral-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            {HERO_SUBHEADLINE}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a {...bookingLinkProps()} className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
              Book a free 20-minute call
            </a>
            <a href="#case-study" className="btn-outline text-lg px-8 py-4 inline-flex items-center gap-2">
              See how it works
              <ArrowDown className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 text-neutral-600 font-medium">{TRUST_LINE}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
