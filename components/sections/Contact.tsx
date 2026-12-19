import { FOUNDATION_CONTACT } from '@/lib/constants';

export default function Contact() {
  const hasContactDetails = Object.values(FOUNDATION_CONTACT).some(Boolean);

  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-5xl px-6 py-16" id="contact">
      <h2 className="text-3xl font-bold text-slate-900" id="contact-title">Contact us</h2>
      {hasContactDetails ? (
        <address className="mt-4 space-y-2 not-italic text-slate-600">
          {FOUNDATION_CONTACT.email && <p>Email: <a className="underline" href={`mailto:${FOUNDATION_CONTACT.email}`}>{FOUNDATION_CONTACT.email}</a></p>}
          {FOUNDATION_CONTACT.phone && <p>Phone: <a className="underline" href={`tel:${FOUNDATION_CONTACT.phone}`}>{FOUNDATION_CONTACT.phone}</a></p>}
          {FOUNDATION_CONTACT.address && <p>{FOUNDATION_CONTACT.address}</p>}
        </address>
      ) : (
        <p className="mt-4 text-slate-600">Contact details will be added soon.</p>
      )}
    </section>
  );
}
