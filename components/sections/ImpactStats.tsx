import { IMPACT_METRICS } from '@/lib/constants';

export default function ImpactStats() {
  return (
    <section aria-label="Foundation impact" className="bg-white px-6 py-14">
      <dl className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        {IMPACT_METRICS.map((metric) => (
          <div className="text-center" key={metric.label}>
            <dt className="text-sm text-slate-600">{metric.label}</dt>
            <dd className="mt-2 text-4xl font-bold text-foundation-primary">{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
