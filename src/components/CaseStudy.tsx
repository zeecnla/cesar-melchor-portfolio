import { FileText, Wrench, CheckCircle2 } from 'lucide-react';
import { caseStudy } from '@/lib/caseStudy';

interface CaseStudyProps {
  /** Condensed version for the ads landing page. */
  condensed?: boolean;
  /** Heading level for the case study title (h2 on the home page). */
  headingLevel?: 'h2' | 'h3';
}

const CaseStudy = ({ condensed = false, headingLevel = 'h2' }: CaseStudyProps) => {
  const Title = headingLevel;
  const Sub = headingLevel === 'h2' ? 'h3' : 'h4';

  const blocks = [
    {
      label: 'The problem',
      icon: FileText,
      accent: 'bg-secondary-100 text-secondary-700',
      body: <p>{caseStudy.problem}</p>,
    },
    {
      label: 'What I built',
      icon: Wrench,
      accent: 'bg-primary-100 text-primary-700',
      body: condensed ? (
        <p>{caseStudy.builtShort}</p>
      ) : (
        <ul className="list-disc pl-5 space-y-2">
          {caseStudy.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      label: 'The result',
      icon: CheckCircle2,
      accent: 'bg-accent-100 text-accent-700',
      body: <p>{condensed ? caseStudy.resultShort : caseStudy.result}</p>,
    },
  ];

  return (
    <article aria-labelledby="case-study-title" className="bg-white rounded-2xl shadow-lg p-6 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary-700 mb-2">Case study</p>
      <Title id="case-study-title" className="text-2xl sm:text-3xl font-display font-bold text-neutral-800 mb-8">
        {caseStudy.title}
      </Title>

      <div className={`grid gap-8 ${condensed ? 'md:grid-cols-3' : 'lg:grid-cols-3'}`}>
        {blocks.map((block) => (
          <section key={block.label} className="text-neutral-700 leading-relaxed">
            <div className="flex items-center gap-3 mb-3">
              <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${block.accent}`}>
                <block.icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <Sub className="text-lg font-display font-semibold text-neutral-800">{block.label}</Sub>
            </div>
            {block.body}
          </section>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-neutral-200">
        <ul className="flex flex-wrap gap-2" aria-label="Technology used">
          {caseStudy.tech.map((tech) => (
            <li key={tech} className="px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default CaseStudy;
