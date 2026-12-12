import { site } from '@/data/site';

const links = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Services', '#services'],
  ['Projects', '#work'],
  ['Contact', '#contact'],
];

export default function Nav() {
  return (
    <header data-nav className="fixed inset-x-0 top-0 z-30 border-b border-white/5 bg-bg/75 px-[max(4vw,16px)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] max-w-[1240px] items-center gap-6">
        <a href="#top" className="mr-auto text-[15px] font-bold tracking-[0.25em] uppercase no-underline">
          {site.name}
        </a>
        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="px-3 py-3 text-[12px] font-semibold tracking-[0.18em] text-soft uppercase no-underline transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="rounded-full border border-ink/30 px-4 py-2.5 text-[12px] font-semibold tracking-[0.18em] uppercase no-underline transition-colors hover:bg-ink hover:text-on md:hidden">
          Contact
        </a>
      </div>
    </header>
  );
}
