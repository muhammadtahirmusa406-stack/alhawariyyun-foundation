'use client';

import { useState, type FormEvent } from 'react';

export interface VolunteerSubmission {
  name: string;
  email: string;
  phone: string;
  interests: string;
}

export interface VolunteerFormProps {
  onSubmit?: (submission: VolunteerSubmission) => void | Promise<void>;
}

export default function VolunteerForm({ onSubmit }: VolunteerFormProps) {
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSubmit) {
      setMessage('Volunteer submissions are not connected yet.');
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const submission: VolunteerSubmission = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      interests: String(formData.get('interests') ?? ''),
    };

    try {
      await onSubmit(submission);
      form.reset();
      setMessage('Thank you. Your volunteer interest has been submitted.');
    } catch {
      setMessage('We could not submit your information. Please try again later.');
    }
  }

  return (
    <section aria-labelledby="volunteer-title" className="mx-auto max-w-3xl px-6 py-16" id="volunteer">
      <h2 className="text-3xl font-bold text-slate-900" id="volunteer-title">Volunteer with us</h2>
      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Name
          <input autoComplete="name" className="rounded-lg border border-slate-300 px-3 py-2" name="name" required />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Email
          <input autoComplete="email" className="rounded-lg border border-slate-300 px-3 py-2" name="email" required type="email" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Phone
          <input autoComplete="tel" className="rounded-lg border border-slate-300 px-3 py-2" name="phone" type="tel" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          How would you like to help?
          <textarea className="min-h-28 rounded-lg border border-slate-300 px-3 py-2" name="interests" />
        </label>
        <button className="w-fit rounded-full bg-foundation-primary px-5 py-3 font-semibold text-white" type="submit">
          Send volunteer interest
        </button>
        <p aria-live="polite" className="min-h-5 text-sm text-slate-600">{message}</p>
      </form>
    </section>
  );
}
