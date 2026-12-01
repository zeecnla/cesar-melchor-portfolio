import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from './ContactForm';
import { CONTACT_EMAIL } from '@/lib/site';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white" aria-labelledby="contact-heading">
      <div className="container-custom max-w-6xl">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Let&apos;s talk about your project</span>
          </h2>
          <p className="text-lg text-neutral-600">
            Tell me what&apos;s slowing your team down. I&apos;ll follow up with next steps and, if it&apos;s a
            fit, a fixed-price quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <ul className="space-y-6">
              <li className="flex items-center gap-4">
                <span className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary-700" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-800">Email</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-700 underline-offset-4 hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary-700" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-800">Phone</p>
                  <p className="text-neutral-700">Available upon request</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-accent-700" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-800">Location</p>
                  <p className="text-neutral-700">Los Angeles, CA &amp; remote</p>
                </div>
              </li>
            </ul>

            <div className="p-6 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl flex gap-3">
              <Clock className="w-5 h-5 text-primary-700 mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-neutral-800 mb-1">Reply within 1 business day</h3>
                <p className="text-neutral-700 text-sm">
                  Every message gets a personal reply from me, not an autoresponder.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm source="home" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
