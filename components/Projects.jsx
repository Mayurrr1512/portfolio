import { projects } from '@/data/site';
import ProjectArt from './ProjectArt';

const status = {
  live: ['Live', 'bg-green-500'],
  done: ['Completed', 'bg-sky-400'],
  progress: ['Ongoing', 'bg-amber-500'],
  planned: ['Planned', 'bg-soft'],
};

export default function Projects() {
  return (
    <section id="work" className="band">
      <div className="wrap">
        <div data-reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">Selected work</h2>
          <p className="max-w-[30em] text-soft">Full-stack projects and real-world work, with the code on GitHub.</p>
        </div>
        <div data-stagger className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => {
            const [label, dot] = status[p.status];
            return (
              <article key={p.title} className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,.35)]">
                {p.image ? (
                  <div className="aspect-[16/10] overflow-hidden border-b border-line bg-alt">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                ) : (
                  <div className="aspect-[16/10] overflow-hidden border-b border-line bg-alt px-6 pt-6">
                    <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                      <ProjectArt name={p.art} />
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="text-[19px] font-bold tracking-tight">{p.title}</h3>
                    <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-soft">
                      <span className={`size-[7px] rounded-full ${dot}`} />{label}
                    </span>
                  </div>
                  <p className="mb-4 text-base text-soft">{p.description}</p>
                  <ul className="mt-auto mb-[18px] flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <li key={t} className="rounded-md border border-line bg-alt px-2.5 py-0.5 text-[13px] font-medium">{t}</li>)}
                  </ul>
                  <div className="flex gap-5 text-[15px] font-semibold">
                    {p.live && <a href={p.live} className="py-1.5 underline-offset-4 hover:underline">Live site</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="py-1.5 underline-offset-4 hover:underline">View on GitHub</a>}
                    {!p.live && !p.code && <a href="#experience" className="py-1.5 underline-offset-4 hover:underline">See experience</a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
