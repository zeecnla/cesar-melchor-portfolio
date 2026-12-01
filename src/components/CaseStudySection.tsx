import CaseStudy from './CaseStudy';
import { bookingLinkProps } from '@/lib/site';

const CaseStudySection = () => {
  return (
    <section id="case-study" className="section-padding bg-white" aria-labelledby="work-heading">
      <div className="container-custom max-w-6xl">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 id="work-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">How it works in practice</span>
          </h2>
          <p className="text-lg text-neutral-600">A recent project, start to finish.</p>
        </div>

        <CaseStudy headingLevel="h3" />

        <div className="text-center mt-12 p-8 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl">
          <h3 className="text-2xl font-display font-semibold mb-4">Have a process like this?</h3>
          <p className="text-neutral-700 mb-6 max-w-2xl mx-auto">
            Tell me how it works today. I&apos;ll tell you what I&apos;d automate first and what it would cost.
          </p>
          <a {...bookingLinkProps()} className="btn-primary text-lg px-8 py-4 inline-block">
            Book a free 20-minute call
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
