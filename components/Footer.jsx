import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-line px-[max(5vw,16px)] py-7 text-sm text-soft">
      <div className="wrap flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind CSS and GSAP.</span>
        <a href="#top" className="no-underline hover:text-ink">Back to top</a>
      </div>
    </footer>
  );
}
