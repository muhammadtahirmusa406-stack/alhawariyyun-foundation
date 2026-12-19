'use client';

import { useState, type FormEvent } from 'react';
import { volunteerSchema } from '@/lib/validation';

export interface VolunteerSubmission {
  name: string;
  email: string;
  phone: string;
  interests: string;
}

export interface VolunteerFormProps {
  onSubmit?: (submission: VolunteerSubmission) => void | Promise<void>;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'interests', string>>;

export default function VolunteerForm({ onSubmit }: VolunteerFormProps) {
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setIsError(false);
    setFieldErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = volunteerSchema.safeParse({
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      interests: String(formData.get('interests') ?? ''),
      website: String(formData.get('website') ?? ''),
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'name' || key === 'email' || key === 'phone' || key === 'interests') {
          nextErrors[key] ??= issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setIsError(true);
      setMessage('Please correct the highlighted fields and try again.');
      return;
    }

    if (!onSubmit) {
      setMessage('Volunteer submissions are not connected yet.');
      return;
    }

    const submission: VolunteerSubmission = {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? '',
      interests: parsed.data.interests ?? '',
    };

    setIsSubmitting(true);
    try {
      await onSubmit(submission);
      form.reset();
      setMessage('Thank you. Your volunteer interest has been submitted.');
    } catch {
      setIsError(true);
      setMessage('We could not submit your information. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="volunteer-title" className="mx-auto max-w-3xl px-6 py-16" id="volunteer">
      <h2 className="text-3xl font-bold text-slate-900" id="volunteer-title">Volunteer with us</h2>
      <form className="mt-6 grid gap-4" noValidate onSubmit={handleSubmit}>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="volunteer-website">Website</label>
          <input
            autoComplete="off"
            id="volunteer-website"
            name="website"
            tabIndex={-1}
            type="text"
          />
        </div>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Name
          <input
            aria-describedby={fieldErrors.name ? 'volunteer-name-error' : undefined}
            aria-invalid={Boolean(fieldErrors.name)}
            autoComplete="name"
            className="rounded-lg border border-slate-300 px-3 py-2"
            maxLength={100}
            name="name"
            required
          />
          {fieldErrors.name && (
            <span className="text-xs text-red-700" id="volunteer-name-error" role="alert">
              {fieldErrors.name}
            </span>
          )}
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Email
          <input
            aria-describedby={fieldErrors.email ? 'volunteer-email-error' : undefined}
            aria-invalid={Boolean(fieldErrors.email)}
            autoComplete="email"
            className="rounded-lg border border-slate-300 px-3 py-2"
            maxLength={254}
            name="email"
            required
            type="email"
          />
          {fieldErrors.email && (
            <span className="text-xs text-red-700" id="volunteer-email-error" role="alert">
              {fieldErrors.email}
            </span>
          )}
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Phone
          <input
            aria-describedby={fieldErrors.phone ? 'volunteer-phone-error' : undefined}
            aria-invalid={Boolean(fieldErrors.phone)}
            autoComplete="tel"
            className="rounded-lg border border-slate-300 px-3 py-2"
            maxLength={40}
            name="phone"
            type="tel"
          />
          {fieldErrors.phone && (
            <span className="text-xs text-red-700" id="volunteer-phone-error" role="alert">
              {fieldErrors.phone}
            </span>
          )}
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          How would you like to help?
          <textarea
            aria-describedby={fieldErrors.interests ? 'volunteer-interests-error' : undefined}
            aria-invalid={Boolean(fieldErrors.interests)}
            className="min-h-28 rounded-lg border border-slate-300 px-3 py-2"
            maxLength={2000}
            name="interests"
          />
          {fieldErrors.interests && (
            <span className="text-xs text-red-700" id="volunteer-interests-error" role="alert">
              {fieldErrors.interests}
            </span>
          )}
        </label>
        <button
          className="w-fit rounded-full bg-foundation-primary px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Submitting...' : 'Send volunteer interest'}
        </button>
        <p
          aria-live="polite"
          className={`min-h-5 text-sm ${isError ? 'text-red-700' : 'text-slate-600'}`}
        >
          {message}
        </p>
      </form>
    </section>
  );
}
