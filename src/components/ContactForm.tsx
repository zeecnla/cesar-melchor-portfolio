'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, CheckCircle, AlertCircle, CalendarDays } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CONTACT_LIMITS,
  EMPTY_CONTACT_FORM,
  validateContact,
  type ContactApiResponse,
  type ContactErrors,
  type ContactField,
  type ContactFormValues,
  type ContactSource,
} from '@/lib/contact';
import { BOOKING_URL, bookingLinkProps, CONTACT_EMAIL } from '@/lib/site';

interface ContactFormProps {
  source: ContactSource;
}

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'rate_limited';

const inputClass =
  'w-full px-4 py-3 border border-neutral-400 rounded-lg bg-white text-neutral-800 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-colors aria-[invalid=true]:border-red-600';

const ContactForm = ({ source }: ContactFormProps) => {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [sentName, setSentName] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'rate_limited') {
      statusRef.current?.focus();
    }
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as ContactField]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const focusFirstError = (fieldErrors: ContactErrors) => {
    const order: ContactField[] = ['name', 'email', 'message', 'company', 'budget'];
    const first = order.find((field) => fieldErrors[field]);
    if (first) document.getElementById(`contact-${first}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const check = validateContact({ ...values, source });
    if (!check.ok) {
      setErrors(check.errors);
      focusFirstError(check.errors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, source }),
      });
      const result = (await response.json().catch(() => ({ ok: false }))) as ContactApiResponse;

      if (response.status === 429) {
        setStatus('rate_limited');
        return;
      }
      if (result.errors) {
        setErrors(result.errors);
        setStatus('idle');
        focusFirstError(result.errors);
        return;
      }
      if (!response.ok || !result.ok) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      // Server validated the message but has no EmailJS private key: send from the browser.
      if (!result.delivered && result.templateParams) {
        const emailjs = (await import('@emailjs/browser')).default;
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id',
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'your_template_id',
          result.templateParams,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key'
        );
      }

      setSentName(values.name.trim().split(/\s+/)[0] ?? '');
      setValues(EMPTY_CONTACT_FORM);
      setStatus('success');
      window.dispatchEvent(new CustomEvent('contact:lead', { detail: { source } }));
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    }
  };

  const describedBy = (field: ContactField, hint?: string) =>
    [hint, errors[field] ? `contact-${field}-error` : undefined].filter(Boolean).join(' ') || undefined;

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-2 text-sm text-red-700 flex items-start gap-1">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="p-8 bg-accent-50 border border-accent-200 rounded-2xl text-center focus:outline-none"
      >
        <CheckCircle className="w-12 h-12 text-accent-700 mx-auto mb-4" aria-hidden="true" />
        <h3 className="text-2xl font-display font-semibold text-neutral-800 mb-2">
          Thanks{sentName ? `, ${sentName}` : ''}! Your message is on its way.
        </h3>
        <p className="text-neutral-700 mb-6">I&apos;ll reply within 1 business day.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline">
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Contact form">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-800 mb-2">
              Name <span className="text-neutral-600 font-normal">(required)</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name}
              value={values.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy('name')}
              className={inputClass}
            />
            {fieldError('name')}
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-800 mb-2">
              Email <span className="text-neutral-600 font-normal">(required)</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              maxLength={CONTACT_LIMITS.email}
              value={values.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy('email')}
              className={inputClass}
            />
            {fieldError('email')}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-800 mb-2">
            What do you need help with? <span className="text-neutral-600 font-normal">(required)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={CONTACT_LIMITS.message}
            value={values.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message', 'contact-message-hint')}
            className={`${inputClass} resize-y`}
          />
          <p id="contact-message-hint" className="mt-2 text-sm text-neutral-600">
            A few sentences is plenty: what runs on paper or spreadsheets today, and what you&apos;d like instead.
          </p>
          {fieldError('message')}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-company" className="block text-sm font-medium text-neutral-800 mb-2">
              Company <span className="text-neutral-600 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              id="contact-company"
              name="company"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.company}
              value={values.company}
              onChange={handleChange}
              aria-invalid={!!errors.company}
              aria-describedby={describedBy('company')}
              className={inputClass}
            />
            {fieldError('company')}
          </div>
          <div>
            <label htmlFor="contact-budget" className="block text-sm font-medium text-neutral-800 mb-2">
              Budget <span className="text-neutral-600 font-normal">(optional)</span>
            </label>
            <select
              id="contact-budget"
              name="budget"
              value={values.budget}
              onChange={handleChange}
              aria-invalid={!!errors.budget}
              aria-describedby={describedBy('budget')}
              className={inputClass}
            >
              <option value="">Select a range</option>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldError('budget')}
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
        <div className="absolute -left-[10000px] w-px h-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            type="text"
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full btn-primary text-lg py-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {submitting ? (
            <>
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="w-5 h-5" aria-hidden="true" />
              Send message
            </>
          )}
        </button>

        <p className="text-sm text-neutral-600 text-center">I reply to every message within 1 business day.</p>

        {(status === 'error' || status === 'rate_limited') && (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            className="flex items-start gap-2 text-red-800 bg-red-50 border border-red-200 p-4 rounded-lg focus:outline-none"
          >
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
            <p>
              {status === 'rate_limited'
                ? 'You’ve sent several messages in a short time. Please wait a few minutes and try again, or '
                : 'Sorry, your message didn’t go through. Please try again, or '}
              email me directly at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        )}
      </form>

      {BOOKING_URL && (
      <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl text-center">
        <p className="font-semibold text-neutral-800 mb-3">Prefer to talk?</p>
        <a {...bookingLinkProps()} className="btn-outline inline-flex items-center gap-2">
          <CalendarDays className="w-5 h-5" aria-hidden="true" />
          Book a free 20-minute call
        </a>
      </div>
      )}
    </div>
  );
};

export default ContactForm;
