import type { Metadata } from 'next';
import { Wrench, ListChecks, Users, ArrowDown } from 'lucide-react';
import CaseStudy from '@/components/CaseStudy';
import ContactForm from '@/components/ContactForm';
import { buildMetadata } from '@/lib/seo';
import { HERO_SUBHEADLINE, TRUST_LINE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Replace Paper Forms & Spreadsheets with Simple Apps | Cesar Melchor, Los Angeles',
  description:
    'Still running your business on paper and spreadsheets? I build simple custom apps that replace manual data entry. Free 20-minute call, fixed-price quote.',
  path: '/automation',
});

const points = [
  {
    title: 'What I build',
    body: 'Simple, secure web apps that replace paper forms, spreadsheets, and re-typing: digital forms and checklists, approvals, portals, and connections between the systems you already use.',
    icon: Wrench,
    accent: 'bg-primary-100 text-primary-700',
  },
  {
    title: 'How it works',
    body: 'We start with a free 20-minute call about how things work today. I send a fixed-price scope. Then I build it, launch it, and get your team using it.',
    icon: ListChecks,
    accent: 'bg-secondary-100 text-secondary-700',
  },
  {
    title: 'Who it’s for',
    body: 'Owners and managers of small and mid-size businesses, nonprofits, and schools in the Los Angeles area who are tired of paperwork and manual data entry.',
    icon: Users,
    accent: 'bg-accent-100 text-accent-700',
  },
];

export default function AutomationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-10 pb-16 sm:pt-16 sm:pb-24" aria-labelledby="lp-heading">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-50 via-white to-secondary-50" aria-hidden="true" />
        <div className="max-w-4xl mx-auto text-center">
          <h1 id="lp-heading" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance">
            <span className="text-neutral-800">Still running your business on </span>
            <span className="gradient-text">paper and spreadsheets?</span>
          </h1>
          <p className="text-lg sm:text-xl text-neutral-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            {HERO_SUBHEADLINE}
          </p>
          <a href="#contact" className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
            Get a free, fixed-price quote
            <ArrowDown className="w-5 h-5" aria-hidden="true" />
          </a>
          <p className="mt-8 text-neutral-600 font-medium">{TRUST_LINE}</p>
        </div>
      </section>

      {/* Three points */}
      <section className="px-4 py-16 bg-neutral-50" aria-label="What I do, how it works, and who it's for">
        <ul className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {points.map((point) => (
            <li key={point.title} className="bg-white rounded-xl shadow-lg p-7">
              <span className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 ${point.accent}`}>
                <point.icon className="w-6 h-6" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-display font-semibold text-neutral-800 mb-3">{point.title}</h2>
              <p className="text-neutral-700 leading-relaxed">{point.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Case study */}
      <section className="px-4 py-16" aria-label="Case study">
        <div className="max-w-6xl mx-auto">
          <CaseStudy condensed headingLevel="h2" />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 py-16 bg-neutral-50" aria-labelledby="lp-contact-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 id="lp-contact-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
              <span className="gradient-text">Tell me how it works today</span>
            </h2>
            <p className="text-lg text-neutral-700">
              Describe the paperwork or spreadsheet that slows your team down. I&apos;ll reply within 1 business
              day with next steps.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10">
            <ContactForm source="automation" />
          </div>
        </div>
      </section>
    </>
  );
}
