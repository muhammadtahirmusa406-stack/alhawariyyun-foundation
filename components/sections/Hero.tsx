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
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0b4f2e] via-foundation-primary to-[#0d5a34] px-6 py-20 text-center text-white sm:py-28">
      <div className="relative mx-auto max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">
          Established {FOUNDATION_INFO.foundedYear} · Dutse, Jigawa State
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90">{description}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            className="inline-flex rounded-full bg-foundation-accent px-7 py-3.5 font-semibold text-white shadow-sm transition hover:opacity-90"
            href="#donate"
          >
            Support our work
          </a>
          <a
            className="inline-flex rounded-full border border-white/35 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            href="#programs"
          >
            Explore programs
          </a>
        </div>
      </div>
    </section>
  );
}
