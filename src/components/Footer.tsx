import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import CurrentYear from './CurrentYear';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PERSONAL_LINKS } from '@/lib/site';

const professionalLinks = [
  { name: 'LinkedIn', url: LINKEDIN_URL, icon: Linkedin },
  { name: 'GitHub', url: GITHUB_URL, icon: Github },
  { name: 'Email', url: `mailto:${CONTACT_EMAIL}`, icon: Mail },
];

const quickLinks = [
  { name: 'Services', href: '/#services' },
  { name: 'Case Study', href: '/#case-study' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
];

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container-custom">
        <div className="py-16 px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center" aria-hidden="true">
                  <span className="text-white font-bold text-sm">CM</span>
                </span>
                <span className="font-display font-bold text-xl">Cesar Melchor</span>
              </Link>
              <p className="text-neutral-300 mb-6 max-w-md leading-relaxed">
                Custom business software and workflow automation for small and mid-size businesses,
                nonprofits, and schools.
              </p>
              <ul className="flex gap-3">
                {professionalLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      {...(link.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={link.name}
                      className="w-11 h-11 bg-neutral-800 rounded-lg flex items-center justify-center text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors"
                    >
                      <link.icon size={20} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick links */}
            <nav aria-label="Footer">
              <h2 className="font-display font-semibold text-lg mb-4">Quick Links</h2>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-neutral-300 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <h2 className="font-display font-semibold text-lg mb-4">Get in Touch</h2>
              <ul className="space-y-3 text-neutral-300">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>Phone: available upon request</li>
                <li>Los Angeles, CA &amp; remote</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 py-6 px-4 space-y-4 text-sm text-neutral-300">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p>
              © <CurrentYear /> Cesar Melchor. All rights reserved.
            </p>
            <ul className="flex items-center gap-6">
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
          <p className="text-center md:text-left text-neutral-400">
            <span className="mr-2">Personal:</span>
            {PERSONAL_LINKS.map((link, i) => (
              <span key={link.name}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline-offset-4 hover:underline">
                  {link.name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
