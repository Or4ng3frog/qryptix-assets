import { SITE } from '@/lib/config';

const PARTS = [
  { h: 'Player login', p: 'Players connect a wallet to the account they already have in your game.' },
  { h: 'Your own shelf', p: 'You choose the items, the pictures and the prices. Players preview them like in the demo above.' },
  { h: 'Item delivery', p: 'Your game gets a message once a payment is verified and unlocks the item.' },
];

export function DeveloperPitch() {
  return (
    <section id="developers" className="border-t border-white/[0.08] bg-onyx">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl">Make games? This could be your store.</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ash">
            Galactic Idle Saga is the first test case. The plan is one store that small studios can add to their own
            game without building a shop from scratch.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=Qryptix%20item%20store%20for%20our%20game`}
            className="mt-8 inline-block rounded-xl bg-gold-gradient px-6 py-3.5 font-semibold text-obsidian transition-[filter] hover:brightness-105"
          >
            Tell us about your game
          </a>
        </div>
        <div>
          <dl className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {PARTS.map((x) => (
              <div key={x.h} className="grid gap-1.5 py-6 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="font-serif text-xl font-medium text-ivory">{x.h}</dt>
                <dd className="leading-relaxed text-ash">{x.p}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-ash">
            Status: concept and demo. There is no partner game yet. Payments in QTX depend on the token contract, an
            independent audit and legal review.
          </p>
        </div>
      </div>
    </section>
  );
}
