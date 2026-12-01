/**
 * Contact form schema shared by the client form and the /api/contact route.
 */

export const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000+',
] as const;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  company: 150,
  message: 5000,
} as const;

export type ContactSource = 'home' | 'automation';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  company: string;
  budget: string;
  /** Honeypot. Real visitors never see or fill this field. */
  website: string;
}

export interface ContactPayload extends ContactFormValues {
  source: ContactSource;
}

export type ContactField = 'name' | 'email' | 'message' | 'company' | 'budget';
export type ContactErrors = Partial<Record<ContactField, string>>;

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  name: '',
  email: '',
  message: '',
  company: '',
  budget: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const asString = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export function validateContact(
  input: unknown
): { ok: true; data: ContactPayload } | { ok: false; errors: ContactErrors } {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;

  const data: ContactPayload = {
    name: asString(raw.name),
    email: asString(raw.email),
    message: asString(raw.message),
    company: asString(raw.company),
    budget: asString(raw.budget),
    website: asString(raw.website),
    source: raw.source === 'automation' ? 'automation' : 'home',
  };

  const errors: ContactErrors = {};

  if (!data.name) errors.name = 'Please enter your name.';
  else if (data.name.length > CONTACT_LIMITS.name) errors.name = `Please keep your name under ${CONTACT_LIMITS.name} characters.`;

  if (!data.email) errors.email = 'Please enter your email address.';
  else if (data.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(data.email))
    errors.email = 'Please enter a valid email address, like name@company.com.';

  if (!data.message) errors.message = 'Please tell me a little about what you need help with.';
  else if (data.message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep your message under ${CONTACT_LIMITS.message} characters.`;

  if (data.company.length > CONTACT_LIMITS.company)
    errors.company = `Please keep the company name under ${CONTACT_LIMITS.company} characters.`;

  if (data.budget && !(BUDGET_OPTIONS as readonly string[]).includes(data.budget))
    errors.budget = 'Please choose one of the budget options.';

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}

/**
 * Parameters for the existing EmailJS template. `project_type` and `timeline`
 * are kept so the template keeps rendering after those fields were removed.
 */
export function toTemplateParams(data: ContactPayload) {
  return {
    from_name: data.name,
    from_email: data.email,
    company: data.company || 'Not provided',
    project_type: data.source === 'automation' ? 'Automation landing page' : 'Website contact form',
    budget: data.budget || 'Not specified',
    timeline: 'Not specified',
    message: data.message,
    to_email: 'hello@cesarmelchor.me',
  };
}

export type ContactTemplateParams = ReturnType<typeof toTemplateParams>;

export interface ContactApiResponse {
  ok: boolean;
  /** True when the server already delivered the email. */
  delivered?: boolean;
  /** When the server can't send, the client sends these through EmailJS. */
  templateParams?: ContactTemplateParams;
  errors?: ContactErrors;
  error?: string;
}
