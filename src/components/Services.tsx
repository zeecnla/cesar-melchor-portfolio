import { ClipboardCheck, AppWindow, Network } from 'lucide-react';
import { bookingLinkProps, PROJECT_STARTING_PRICE } from '@/lib/site';

const services = [
  {
    title: 'Workflow and paperwork automation',
    problem: 'Forms, approvals, and onboarding run on paper and email.',
    outcome: 'Digital checklists, approvals, and records that update themselves.',
    icon: ClipboardCheck,
    accent: 'bg-primary-100 text-primary-700',
  },
  {
    title: 'Custom business apps and portals',
    problem: "Off-the-shelf software doesn't fit how you work.",
    outcome: 'A secure web app built around your process, with logins and role-based access.',
    icon: AppWindow,
    accent: 'bg-secondary-100 text-secondary-700',
  },
  {
    title: 'System integrations and data migration',
    problem: "Your systems don't talk to each other, so staff re-type data.",
    outcome: 'Connected systems and cleaner data, and a safe move off legacy software.',
    icon: Network,
    accent: 'bg-accent-100 text-accent-700',
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-neutral-50" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 id="services-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">How I can help</span>
          </h2>
          <p className="text-lg text-neutral-600">
            Practical software for teams that are tired of paperwork and copy-paste.
          </p>
        </div>

        <ul className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <li key={service.title} className="bg-white rounded-xl shadow-lg p-7 flex flex-col">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 ${service.accent}`}>
                <service.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-display font-semibold text-neutral-800 mb-4">{service.title}</h3>
              <p className="text-neutral-700 mb-4">
                <span className="font-semibold text-neutral-800">The problem: </span>
                {service.problem}
              </p>
              <p className="text-neutral-700 mt-auto">
                <span className="font-semibold text-neutral-800">The outcome: </span>
                {service.outcome}
              </p>
            </li>
          ))}
        </ul>

        <p className="text-center text-neutral-700 mt-12">
          {PROJECT_STARTING_PRICE && <>Projects typically start at {PROJECT_STARTING_PRICE}. </>}
          <a {...bookingLinkProps()} className="font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-800">
            Book a call
          </a>{' '}
          for a fixed-price quote.
        </p>
      </div>
    </section>
  );
};

export default Services;
