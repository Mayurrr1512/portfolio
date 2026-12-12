import { site } from '@/data/site';

export default function About() {
  const facts = [
    ['Location', site.location],
    ['Education', site.education],
    ['Focus', 'Software and IT support'],
    ['Status', 'Open to work'],
  ];
  return (
    <section id="about" className="band">
      <div className="wrap grid gap-[clamp(32px,6vw,80px)] md:grid-cols-[1fr_1.3fr]">
        <h2 data-reveal className="h2">A developer who cares about the details.</h2>
        <div data-reveal>
          {site.about.map((p) => <p key={p} className="mb-4 text-lg text-soft">{p}</p>)}
          <dl className="mt-7 grid grid-cols-2 border-t border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-line py-[18px]">
                <dt className="text-sm text-soft">{k}</dt>
                <dd className="mt-0.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
