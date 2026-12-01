'use client';

import Script from 'next/script';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { META_PIXEL_ID } from '@/lib/site';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const NOTICE_KEY = 'pixel-notice-dismissed';

/**
 * Loads the Meta Pixel only when NEXT_PUBLIC_META_PIXEL_ID is set, fires a
 * `Lead` event when the contact form succeeds, and shows a short notice.
 */
const MetaPixel = () => {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    if (!META_PIXEL_ID) return;

    try {
      setShowNotice(localStorage.getItem(NOTICE_KEY) !== '1');
    } catch {
      setShowNotice(true);
    }

    const onLead = () => window.fbq?.('track', 'Lead');
    window.addEventListener('contact:lead', onLead);
    return () => window.removeEventListener('contact:lead', onLead);
  }, []);

  if (!META_PIXEL_ID) return null;

  const dismiss = () => {
    setShowNotice(false);
    try {
      localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      // Storage unavailable; the notice just reappears next visit.
    }
  };

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(META_PIXEL_ID)});
fbq('track', 'PageView');`}
      </Script>

      {showNotice && (
        <div
          role="region"
          aria-label="Tracking notice"
          className="fixed bottom-0 inset-x-0 z-50 bg-neutral-900 text-neutral-100 px-4 py-3 shadow-2xl"
        >
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 text-sm">
            <p className="flex-1">
              This page uses the Meta Pixel to measure how well my ads work. Your message is never shared with
              Meta. See the{' '}
              <Link href="/privacy" className="underline font-semibold">
                Privacy Policy
              </Link>{' '}
              for details and choices.
            </p>
            <button
              type="button"
              onClick={dismiss}
              className="px-4 py-2 rounded-lg bg-white text-neutral-900 font-semibold hover:bg-neutral-200"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MetaPixel;
