import { FOUNDATION_CONTACT } from '@/lib/constants';

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-5xl px-6 py-16" id="contact">
      <h2 className="text-3xl font-bold text-slate-900" id="contact-title">Contact us</h2>
      <address className="mt-5 space-y-3 not-italic text-slate-600">
        <p>
          <span className="font-semibold text-slate-900">Primary contact:</span>{' '}
          {FOUNDATION_CONTACT.secretary}
        </p>
        {FOUNDATION_CONTACT.email && (
          <p>
            Email:{' '}
            <a className="underline hover:text-foundation-primary" href={`mailto:${FOUNDATION_CONTACT.email}`}>
              {FOUNDATION_CONTACT.email}
            </a>
          </p>
        )}
        <p>
          Phone:{' '}
          <a
            className="font-semibold underline hover:text-foundation-primary"
            href={`tel:${FOUNDATION_CONTACT.phoneHref}`}
          >
            {FOUNDATION_CONTACT.phone}
          </a>
        </p>
        <p>{FOUNDATION_CONTACT.address}</p>
      </address>
    </section>
  );
}
