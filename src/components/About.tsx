'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skillGroups = [
  { name: 'Back end', items: ['C#', 'ASP.NET Core', 'Entity Framework', 'REST APIs'] },
  { name: 'Front end', items: ['React', 'TypeScript', 'Next.js'] },
  { name: 'Data', items: ['SQL Server', 'Oracle', 'PostgreSQL'] },
  { name: 'Integration', items: ['DocuWare', 'workflow automation'] },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-white" aria-labelledby="about-heading">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 id="about-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              One developer, from the first call through launch
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-neutral-700 leading-relaxed mb-4">
                  I&apos;m Cesar Melchor, a full stack developer in Los Angeles with over 9 years of experience
                  building secure software for government and enterprise.
                </p>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Most of my work starts with a process that runs on paper, email, and spreadsheets. I turn it
                  into a simple web app that fits how your team already works and connects to the systems you
                  already have, so nobody has to re-type the same data twice.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  I work remotely with businesses, nonprofits, and schools, and you work directly with me the
                  whole way, from scoping through building and launch.
                </p>
              </div>
            </motion.div>

            {/* What I work with */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-display font-semibold mb-6">What I work with</h3>
              <dl className="grid sm:grid-cols-2 gap-6">
                {skillGroups.map((group) => (
                  <div key={group.name} className="p-5 bg-neutral-50 rounded-xl">
                    <dt className="font-semibold text-neutral-800 mb-2">{group.name}</dt>
                    <dd className="text-neutral-700">{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
