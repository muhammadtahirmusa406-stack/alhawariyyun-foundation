import { FOUNDATION_INFO, FOUNDATION_LEADERSHIP } from '@/lib/constants';

export interface AboutProps {
  mission?: string;
}

export default function About({ mission = FOUNDATION_INFO.mission }: AboutProps) {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-5xl px-6 py-16" id="about">
      <p className="text-sm font-semibold uppercase tracking-widest text-foundation-primary">Who we are</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900" id="about-title">About the Foundation</h2>
      <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-600">{mission}</p>
      <div
        aria-label="Our leadership and patron"
        className="mt-8 grid gap-6 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 md:grid-cols-2"
      >
        <article>
          <p className="text-sm font-semibold uppercase tracking-widest text-foundation-accent">
            Our Leadership &amp; Patron
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">
            {FOUNDATION_LEADERSHIP.patronName}
          </h3>
          <p className="mt-2 font-medium text-foundation-primary">
            {FOUNDATION_LEADERSHIP.patronTitle} · {FOUNDATION_LEADERSHIP.patronHonorific}
          </p>
          <p className="mt-2 leading-7 text-slate-600">{FOUNDATION_LEADERSHIP.patronRole}</p>
        </article>
        <article className="border-t border-emerald-200 pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <p className="text-sm font-semibold uppercase tracking-widest text-foundation-primary">Foundation Secretary</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">{FOUNDATION_LEADERSHIP.secretaryName}</h3>
          <p className="mt-2 leading-7 text-slate-600">{FOUNDATION_LEADERSHIP.secretaryRole}</p>
        </article>
      </div>
    </section>
  );
}
