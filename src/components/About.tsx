'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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

  return (
    <section id="about" className="section-padding bg-white" role="main" aria-label="About section">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Passionate developer with a love for creating exceptional digital experiences
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Hello! I&apos;m Cesar Melchor, a passionate full-stack developer with over 9 years of experience 
                  building everything from simple business websites to enterprise-level applications. I specialize 
                  in React, Next.js, ASP.NET MVC, Web APIs, SQL Server, and SEO optimization, with extensive 
                  experience in both simple projects and complex system integrations.
                </p>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Currently, I&apos;m working on an innovative onboarding application that streamlines the employee 
                  onboarding process by moving everything online and integrating seamlessly with existing HR systems. 
                  This custom-built solution uses ASP.NET MVC, Web APIs, and SQL Server to create a comprehensive 
                  platform that significantly reduces onboarding time while improving the overall experience.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  My experience spans both modern web technologies and enterprise systems, allowing me to bridge 
                  the gap between cutting-edge development and business-critical applications. When I&apos;m not coding, 
                  you can find me streaming on Twitch, creating content on YouTube, or exploring new technologies.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600">9+</div>
                  <div className="text-sm text-neutral-600">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-secondary-50 rounded-lg">
                  <div className="text-2xl font-bold text-secondary-600">Enterprise</div>
                  <div className="text-sm text-neutral-600">Applications</div>
                </div>
                <div className="text-center p-4 bg-accent-50 rounded-lg">
                  <div className="text-2xl font-bold text-accent-600">Full-Stack</div>
                  <div className="text-sm text-neutral-600">Development</div>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <div className="text-2xl font-bold text-neutral-600">Custom</div>
                  <div className="text-sm text-neutral-600">Solutions</div>
                </div>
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
