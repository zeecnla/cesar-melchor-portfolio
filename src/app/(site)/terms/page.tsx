import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service | Cesar Melchor',
  description: 'The terms that apply when you use cesarmelchor.me.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="November 30, 2026">
      <p>
        These terms apply to your use of cesarmelchor.me (the &ldquo;site&rdquo;), run by Cesar Melchor, a freelance
        software developer based in Los Angeles, California. By using the site, you agree to these terms.
      </p>

      <h2>About this site</h2>
      <p>
        The site describes my services and lets you contact me. The information here is general and for
        informational purposes only. It is not an offer to do any specific work at any specific price.
      </p>

      <h2>Working together</h2>
      <p>
        Sending a message or booking a call does not create a client relationship. Any project we agree to will be
        covered by a separate written agreement or statement of work, and that agreement will control if it differs
        from anything on this site.
      </p>

      <h2>Using the site</h2>
      <p>Please don&apos;t:</p>
      <ul>
        <li>Send spam, unsolicited sales pitches, or automated submissions through the contact form</li>
        <li>Try to disrupt, overload, or gain unauthorized access to the site</li>
        <li>Use the site for anything unlawful</li>
      </ul>

      <h2>Content and ownership</h2>
      <p>
        The text, design, and code of this site belong to me unless noted otherwise. You&apos;re welcome to link to
        the site and share it, but please don&apos;t copy substantial parts of it and present them as your own.
      </p>

      <h2>Links to other sites</h2>
      <p>
        The site links to other websites, such as LinkedIn, GitHub, and my scheduling tool. I&apos;m not responsible
        for their content or practices.
      </p>

      <h2>No warranties</h2>
      <p>
        I try to keep the site accurate and available, but it is provided &ldquo;as is,&rdquo; without warranties of
        any kind. I may change or remove content at any time.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, I am not liable for any indirect or consequential damages arising from
        your use of the site.
      </p>

      <h2>Privacy</h2>
      <p>
        How I handle the information you share is described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of California.</p>

      <h2>Changes</h2>
      <p>If I update these terms, I&apos;ll change the date at the top of this page.</p>

      <h2>Contact</h2>
      <p>
        Questions? Email me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
