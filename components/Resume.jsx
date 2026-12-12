import { site } from '@/data/site';

export default function Resume() {
  return (
    <section id="resume" className="band pt-0">
      <div data-reveal className="wrap flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-line bg-card p-[clamp(32px,5vw,64px)] text-white">
        <div>
          <h2 className="h2">Resume</h2>
          <p className="mt-2.5 text-[#bdbdbd]">Education, experience and skills on one page.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn border-white bg-white text-[#0a0a0a]">View resume</a>
          <a href="#contact" className="btn border-white/50 bg-transparent text-white">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
