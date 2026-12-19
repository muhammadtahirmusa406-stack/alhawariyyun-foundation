import { FOUNDATION_INFO } from '@/lib/constants';

export interface AboutProps {
  mission?: string;
}

export default function About({ mission = FOUNDATION_INFO.mission }: AboutProps) {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-5xl px-6 py-16" id="about">
      <p className="text-sm font-semibold uppercase tracking-widest text-foundation-primary">Who we are</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900" id="about-title">About the Foundation</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{mission}</p>
    </section>
  );
}
