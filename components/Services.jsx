import { services } from '@/data/site';

export default function Services() {
  return (
    <section id="services" className="band bg-alt">
      <div className="wrap">
        <div data-reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">What I do</h2>
          <p className="max-w-[30em] text-soft">I help startups, agencies and businesses turn ideas into real products.</p>
        </div>
        <div data-stagger className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="group rounded-[20px] border border-line bg-card p-7 transition-colors hover:border-ink/40">
              <span className="silver font-display text-[56px] leading-none">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 mb-3 text-[21px] font-bold tracking-tight">{s.title}</h3>
              <p className="text-soft">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
