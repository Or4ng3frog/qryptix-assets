import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = { title: 'Waitlist confirmed — Qryptix', robots: { index: false } };

export default function WaitlistConfirmedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-luxe w-full max-w-md rounded-3xl p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-obsidian">
          <Icon name="check" size={26} />
        </div>
        <h1 className="font-serif text-2xl font-semibold text-ivory mb-3">You&apos;re on the list</h1>
        <p className="text-sm leading-relaxed text-ash mb-6">
          We&apos;ll email you when there is real progress on Qryptix and its use in games. You can unsubscribe with
          the link in any email.
        </p>
        <a href="/#games" className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 font-grotesk text-sm font-semibold text-obsidian">
          See the gaming plan <Icon name="arrow" size={16} />
        </a>
      </div>
    </main>
  );
}
