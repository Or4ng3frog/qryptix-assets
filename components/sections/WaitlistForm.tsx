'use client';

import { useState } from 'react';
import { FEATURES, WAITLIST } from '@/lib/config';
import { Icon } from '../Icon';

export function WaitlistForm() {
  const open = FEATURES.WAITLIST_ENABLED;
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setState('sending');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, website }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      setState('sent');
    } catch (e: any) {
      setErr(e?.message || 'Something went wrong. Please try again.');
      setState('idle');
    }
  };

  return (
    <div id="waitlist" className="relative scroll-mt-28 glass-luxe rounded-3xl p-6 sm:p-7 shadow-[0_30px_80px_-40px_rgba(227,179,65,0.45)]">
      <div className="absolute -top-px left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      {state === 'sent' ? (
        <div role="status" className="py-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-obsidian">
            <Icon name="mail" size={24} />
          </div>
          <h2 className="font-serif text-2xl font-medium text-ivory mb-2">Check your inbox</h2>
          <p className="text-sm leading-relaxed text-ash">
            Click the link in our email to confirm. You&apos;re only on the list after that.
          </p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h2 className="font-serif text-2xl font-medium text-ivory mb-2">Join the waitlist</h2>
          <p className="text-sm leading-relaxed text-ash mb-5">{WAITLIST.intro}</p>
          <ul className="space-y-2.5 mb-6">
            {WAITLIST.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm text-ivory">
                <Icon name="check" size={16} className="mt-0.5 shrink-0 text-gold" />
                {p}
              </li>
            ))}
          </ul>
          <fieldset disabled={!open || state === 'sending'}>
            <label htmlFor="waitlist-email" className="block text-xs text-ash mb-1.5">Email</label>
            <input
              id="waitlist-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-obsidian/60 border border-white/10 px-4 py-3 text-base text-ivory focus:outline-none focus:border-gold/60 transition-colors mb-4 disabled:opacity-60"
            />
            <div aria-hidden className="absolute -left-[9999px]">
              <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
            <label className="flex items-start gap-3 mb-5 cursor-pointer">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-gold" />
              <span className="text-xs leading-relaxed text-ash">
                Email me updates about Qryptix. I can unsubscribe at any time. Details in the{' '}
                <a href="/privacy" className="text-gold hover:underline">Privacy Policy</a>.
              </span>
            </label>
            {err && <p role="alert" className="text-sm text-red-400 mb-3">{err}</p>}
            <button type="submit" className="w-full rounded-xl bg-gold-gradient py-3.5 font-grotesk font-semibold text-obsidian transition-[filter] enabled:hover:brightness-105 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed">
              {!open ? `Opens ${WAITLIST.opens}` : state === 'sending' ? 'Sending…' : 'Join the waitlist'}
            </button>
          </fieldset>
          <p className="mt-3 text-center text-xs leading-relaxed text-taupe">{WAITLIST.note}</p>
        </form>
      )}
    </div>
  );
}
