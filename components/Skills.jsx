import { skills } from '@/data/site';

const icons = [
  <path key="c" d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
  <g key="l"><path d="M12 2l10 5-10 5L2 7z" /><path d="M2 12l10 5 10-5M2 17l10 5 10-5" /></g>,
  <g key="t"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></g>,
  <g key="p"><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16 15c3 0 5 2 5 5" /></g>,
];

export default function Skills() {
  return (
    <section id="skills" className="band bg-alt">
      <div className="wrap">
        <div data-reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">Skills</h2>
          <p className="max-w-[30em] text-soft">Development, support and systems, plus the people skills that hold it together.</p>
        </div>
        <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <div key={s.title} className="rounded-[18px] border border-line bg-card p-[26px]">
              <span className="mb-[18px] grid size-11 place-items-center rounded-xl bg-alt">
                <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">{icons[i % icons.length]}</svg>
              </span>
              <h3 className="mb-4 text-[19px] font-bold">{s.title}</h3>
              <ul className="grid gap-2.5">
                {s.items.map((i) => (
                  <li key={i} className="flex items-center gap-2.5 text-soft before:size-1.5 before:rounded-full before:bg-ink">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
