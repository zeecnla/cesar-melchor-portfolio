interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

/** Shared layout for plain-language policy pages. */
const LegalPage = ({ title, lastUpdated, children }: LegalPageProps) => {
  return (
    <article className="pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-neutral-800 mb-2">{title}</h1>
        <p className="text-neutral-600 mb-10">Last updated: {lastUpdated}</p>
        <div className="prose prose-neutral max-w-none prose-headings:font-display prose-a:text-primary-700">
          {children}
        </div>
      </div>
    </article>
  );
};

export default LegalPage;
