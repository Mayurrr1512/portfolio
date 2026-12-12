import { experience } from '@/data/site';

export default function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <div data-reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">Experience</h2>
          <p className="max-w-[30em] text-soft">Where I've been building, supporting and learning.</p>
        </div>
        <ol data-stagger className="border-t border-line">
          {experience.map((e) => (
            <li key={e.role + e.company} className="grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[220px_1fr]">
              <div>
                <p className="font-semibold">{e.dates}</p>
                <p className="text-sm text-soft">{e.place}</p>
              </div>
              <div>
                <h3 className="text-[22px] font-bold tracking-tight">{e.role}</h3>
                <p className="mt-1 text-soft">
                  <span className="text-ink">{e.company}</span> · {e.type}
                </p>
                <p className="mt-3 max-w-[60ch] text-soft">{e.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-alt px-2.5 py-0.5 text-[13px] font-medium">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
