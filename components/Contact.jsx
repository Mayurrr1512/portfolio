'use client';
import { useState } from 'react';
import { site } from '@/data/site';

const field = 'w-full rounded-[10px] border border-line bg-bg px-3.5 py-3 text-base text-ink focus:border-ink focus:outline-none';

export default function Contact() {
  const [state, setState] = useState({ sending: false, msg: '' });
  const [copied, setCopied] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || site.web3formsKey;
    if (!key) {
      setState({ sending: false, msg: `The contact form is not set up yet. Please email ${site.email}.` });
      return;
    }
    setState({ sending: true, msg: '' });
    try {
      const data = Object.fromEntries(new FormData(form));
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `New message from ${data.name} via your portfolio`,
          from_name: 'Portfolio contact form',
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Something went wrong.');
      form.reset();
      setState({ sending: false, msg: "Thanks! Your message was sent. I'll reply soon." });
    } catch (err) {
      setState({ sending: false, msg: `Sorry, that didn't send. Please email ${site.email}.` });
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {}
  }

  const ways = [
    ['GitHub', site.github],
    ['LinkedIn', site.linkedin],
  ];

  return (
    <section id="contact" className="band pt-0">
      <div className="wrap grid gap-[clamp(32px,6vw,80px)] md:grid-cols-[1fr_1.2fr]">
        <div data-reveal>
          <h2 className="h2">Let's build something together.</h2>
          <p className="mt-4 text-soft">I'm open to software, IT support and ERP roles in Canada, on-site, hybrid or remote. I usually reply within a day.</p>
          <ul className="mt-7 border-t border-line">
            <li className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3.5">
              <span className="text-sm text-soft">Email</span>
              <button type="button" onClick={copy} className="cursor-pointer py-2 font-semibold hover:underline">{copied ? 'Copied to clipboard' : site.email}</button>
            </li>
            {ways.map(([k, url]) => (
              <li key={k} className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3.5">
                <span className="text-sm text-soft">{k}</span>
                <a href={url} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold [overflow-wrap:anywhere] hover:underline">{url.replace(/^https:\/\/(www\.)?/, '')}</a>
              </li>
            ))}
          </ul>
        </div>
        <form data-reveal onSubmit={onSubmit} className="grid gap-4 rounded-[20px] border border-line bg-card p-[clamp(20px,3vw,32px)] sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium text-soft">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
          <label className="grid gap-1.5 text-sm font-medium text-soft">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
          <label className="grid gap-1.5 text-sm font-medium text-soft sm:col-span-2">Message<textarea name="message" required maxLength={5000} className={`${field} min-h-36 resize-y`} /></label>
          {/* spam trap: Web3Forms rejects submissions where this box is ticked */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="sm:col-span-2"><button disabled={state.sending} className="btn btn-pri disabled:opacity-60">{state.sending ? 'Sending...' : 'Send message'}</button></div>
          <p role="status" className="min-h-6 text-[15px] text-soft sm:col-span-2">{state.msg}</p>
        </form>
      </div>
    </section>
  );
}
