import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | Cesar Melchor',
  description: 'How cesarmelchor.me collects, uses, and protects the information you share through the contact form.',
  path: '/privacy',
});

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="November 30, 2026">
      <p>
        This site is run by Cesar Melchor, a freelance software developer based in Los Angeles, California
        (&ldquo;I,&rdquo; &ldquo;me&rdquo;). This policy explains, in plain language, what information I collect
        through cesarmelchor.me, how I use it, and the choices you have.
      </p>

      <h2>What I collect</h2>
      <p>When you use the contact form, I collect:</p>
      <ul>
        <li>Your name and email address</li>
        <li>Your message describing what you need help with</li>
        <li>Your company name and budget range, if you choose to share them</li>
      </ul>
      <p>
        If you book a call through my scheduling link, the scheduling service collects the details you enter there
        (such as your name, email, and chosen time) under its own privacy policy.
      </p>
      <p>
        Like most websites, my hosting provider automatically records basic technical information when you visit,
        such as your IP address, browser type, and the pages you request. This is used to run and secure the site.
      </p>

      <h2>How I use it</h2>
      <ul>
        <li>To reply to your message and talk with you about your project</li>
        <li>To prepare a quote or proposal if you ask for one</li>
        <li>To provide services if we decide to work together</li>
        <li>To keep the site secure and block spam</li>
      </ul>
      <p>I won&apos;t add you to a mailing list or send you marketing emails unless you ask me to.</p>

      <h2>I don&apos;t sell your information</h2>
      <p>
        I do not sell your personal information. I share it only with the service providers that help me run this
        site and reply to you:
      </p>
      <ul>
        <li>
          <strong>Email delivery:</strong> contact form messages are delivered to my inbox through EmailJS.
        </li>
        <li>
          <strong>Hosting:</strong> the site is hosted on Vercel, which processes the technical information described
          above.
        </li>
        <li>
          <strong>Scheduling:</strong> if you book a call, the booking service I use processes your booking details.
        </li>
      </ul>
      <p>I may also disclose information if the law requires it.</p>

      <h2>Analytics and advertising pixels</h2>
      <p>
        The main pages of this site do not use third-party analytics or advertising trackers. My advertising landing
        page (<Link href="/automation">/automation</Link>) may use the <strong>Meta Pixel</strong>, a tool from Meta
        (Facebook and Instagram) that uses cookies and similar technology to measure how well my ads work. When it is
        enabled, Meta may receive information such as your IP address, browser details, the page you visited, and
        whether you submitted the contact form. Meta uses this information under its own{' '}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
          privacy policy
        </a>
        . The contents of your message are never sent to Meta.
      </p>
      <p>
        You can limit this tracking by blocking third-party cookies in your browser, using a tracker-blocking browser
        extension, or adjusting your{' '}
        <a href="https://www.facebook.com/adpreferences/" target="_blank" rel="noopener noreferrer">
          Meta ad preferences
        </a>
        .
      </p>
      <p>If I add other analytics tools in the future, I will update this policy first.</p>

      <h2>How long I keep it</h2>
      <p>
        I keep contact form messages for as long as needed to reply to you and, if we work together, for my normal
        business and tax records. You can ask me to delete your information at any time.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask me to tell you what information I have about you, correct it, or delete it. Email me at {email}{' '}
        and I&apos;ll respond within a reasonable time. California residents have these rights under California law,
        and I extend them to everyone.
      </p>

      <h2>Security</h2>
      <p>
        I use reasonable measures to protect your information, including encrypted (HTTPS) connections. No method of
        sending or storing data online is completely secure, so please don&apos;t send passwords, payment details, or
        other sensitive information through the contact form.
      </p>

      <h2>Children</h2>
      <p>This site is meant for businesses and is not directed to children under 13.</p>

      <h2>Changes to this policy</h2>
      <p>
        If I change this policy, I&apos;ll update the date at the top of this page.
      </p>

      <h2>Contact</h2>
      <p>Questions about this policy? Email me at {email}.</p>
    </LegalPage>
  );
}
