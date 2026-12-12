import { site, stack } from '@/data/site';
import Figure from './Figure';

export default function Hero() {
  const [first, ...rest] = site.role.split(' ');
  return (
    <>
      <section id="top" data-hero-wrap className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg px-[max(4vw,16px)] pt-[88px]">
        {/* spotlight */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_58%,#2a2a2a_0%,#0b0b0b_55%,#050505_100%)]" />

        <div className="relative mx-auto flex w-full max-w-[1240px] flex-1 flex-col">
          <span data-intro className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-card/60 px-3.5 py-1.5 text-[13px] font-medium text-soft">
            <span className="size-2 rounded-full bg-green-500" />
            {site.status}
          </span>

          {/* big word + figure */}
          <div className="relative mt-auto flex flex-1 items-end justify-center">
            <h1 data-word className="font-display pointer-events-none absolute top-[12%] left-1/2 md:top-[46%] flex -translate-x-1/2 -translate-y-1/2 text-[clamp(72px,21vw,320px)] leading-[0.85] whitespace-nowrap select-none" aria-label={`${site.name}, ${site.role}. Portfolio`}>
              {'PORTFOLIO'.split('').map((l, i) => (
                <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.04em]">
                  <span data-letter className="silver inline-block">{l}</span>
                </span>
              ))}
            </h1>

            <div data-figure className="relative z-10 h-[min(52svh,460px)] md:h-[min(70svh,660px)]">
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.photo} alt={site.name} className="h-full w-auto max-w-none object-contain [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]" />
              ) : (
                <Figure />
              )}
            </div>

            <p data-intro className="absolute bottom-[30%] left-0 z-20 [text-shadow:0_2px_16px_#000] text-[clamp(18px,2.2vw,28px)] leading-tight sm:bottom-[26%]">
              <b className="font-bold">{first}</b> <em className="font-light text-soft">{rest.join(' ')}</em>
            </p>
          </div>

          {/* bottom row */}
          <div className="relative z-20 grid gap-6 border-t border-line py-6 md:grid-cols-[1fr_auto] md:items-center">
            <p data-intro className="max-w-[40em] text-[15px] text-soft">{site.intro}</p>
            <div data-intro className="flex flex-wrap gap-3">
              <a href="#work" className="btn btn-pri">View projects</a>
              <a href="#contact" className="btn">Hire me</a>
            </div>
          </div>
        </div>
      </section>

      {/* moving strip of the stack */}
      <div className="overflow-hidden border-b border-line bg-bg py-5" aria-label="Tech stack">
        <div data-marquee className="flex w-max gap-12 text-[13px] font-semibold tracking-[0.2em] text-soft uppercase">
          {[...stack, ...stack, ...stack, ...stack].map((t, i) => (
            <span key={i} aria-hidden={i >= stack.length} className="flex items-center gap-12 whitespace-nowrap">
              {t}<span className="size-1.5 rounded-full bg-soft/50" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
