'use client';

import { useState } from 'react';
import {
  FOUNDATION_PROGRAMS,
  PROGRAM_CATEGORIES,
  type ProgramCategory,
} from '@/lib/constants';

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory | 'All'>('All');
  const programs = FOUNDATION_PROGRAMS.filter(
    (program) => activeCategory === 'All' || program.category === activeCategory,
  );

  return (
    <section aria-labelledby="programs-title" className="bg-slate-50 px-6 py-16" id="programs">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-foundation-primary">What we do</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900" id="programs-title">Our Programs</h2>
        <div aria-label="Filter programs by category" className="mt-6 flex flex-wrap gap-2" role="group">
          {(['All', ...PROGRAM_CATEGORIES] as const).map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm aria-pressed:border-foundation-primary aria-pressed:bg-foundation-primary aria-pressed:text-white"
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-200 hover:shadow-md" key={program.id}>
              <p className="text-sm font-semibold text-foundation-accent">{program.category}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{program.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{program.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
