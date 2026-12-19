import { FOUNDATION_INFO } from '@/lib/constants';

export interface HeroProps {
  title?: string;
  description?: string;
}

export default function Hero({
  title = FOUNDATION_INFO.name,
  description = FOUNDATION_INFO.tagline,
}: HeroProps) {
  return (
    <section className="bg-foundation-primary px-6 py-20 text-center text-white sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">
          Established 2023 · Dutse, Jigawa State
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/85">{description}</p>
        <a
          className="mt-8 inline-flex rounded-full bg-foundation-accent px-6 py-3 font-semibold text-white hover:opacity-90"
          href="#donate"
        >
          Support our work
        </a>
      </div>
    </section>
  );
}
