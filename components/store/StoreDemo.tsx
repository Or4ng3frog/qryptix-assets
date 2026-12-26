'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { DEMO_BALANCE, STORE_ITEMS, STORE_KINDS, type StoreItem, type StoreKind } from '@/lib/store-demo';
import { Icon } from '../Icon';
import { Logo } from '../Logo';

const find = (id: string) => STORE_ITEMS.find((i) => i.id === id)!;
const START: Record<StoreKind, string> = {
  look: 'look-starweaver',
  scene: 'scene-starfall',
  companion: 'companion-sphinx',
  emblem: 'emblem-aurora',
};

export function StoreDemo() {
  const [kind, setKind] = useState<StoreKind>('look');
  const [worn, setWorn] = useState(START);
  const [owned, setOwned] = useState<string[]>([]);
  const [buying, setBuying] = useState<StoreItem | null>(null);
  const [done, setDone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const spent = owned.reduce((s, id) => s + find(id).price, 0);
  const balance = DEMO_BALANCE - spent;
  const selected = find(worn[kind]);
  const isOwned = owned.includes(selected.id);
  const affordable = balance >= selected.price;

  useEffect(() => {
    if (buying) dialog.current?.showModal();
  }, [buying]);

  const reset = () => { setOwned([]); setWorn(START); };

  return (
    <div className="flex h-svh min-h-[660px] flex-col">
      <header className="relative z-10 border-b border-white/[0.08] bg-obsidian">
        <div className="flex items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <a href="/" aria-label="Qryptix home"><Logo variant="full" size={28} /></a>
          <div className="flex items-center gap-4">
            <button onClick={reset} className="py-2 text-sm text-ash underline-offset-4 hover:text-ivory hover:underline">Start over</button>
            <p className="rounded-lg border border-gold/30 px-3 py-1.5 text-right leading-tight" aria-live="polite">
              <span className="block font-mono text-sm font-semibold tabular-nums text-gold-bright">{balance.toLocaleString('en-US')} QTX</span>
              <span className="block text-xs text-ash">Demo balance</span>
            </p>
          </div>
        </div>
        <p className="border-t border-white/[0.06] bg-raised px-5 py-2 text-center text-xs text-champagne">
          This is a demo. No item is for sale, no wallet is connected and all prices are samples.
        </p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-rows-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(420px,1fr)]">
        <Stage worn={worn} />

        <section aria-label="Items" className="flex min-w-0 shrink-0 flex-col lg:min-h-0 lg:shrink lg:border-l lg:border-white/[0.08]">
          <div className="px-5 pt-4 lg:px-8 lg:pt-8">
            <h1 className="font-serif text-2xl font-semibold leading-tight text-ivory lg:text-4xl">Try it on first</h1>
            <p className="mt-2 hidden max-w-md text-sm leading-relaxed text-ash lg:block">
              Pick items for Galactic Idle Saga and see them together. They change how your team looks, never how strong it is.
            </p>
          </div>

          <div role="tablist" aria-label="Item type" className="store-scroll mt-1 flex gap-6 lg:mt-5 overflow-x-auto border-b border-white/[0.08] px-5 lg:px-8">
            {STORE_KINDS.map((k) => (
              <button
                key={k.id}
                role="tab"
                aria-selected={kind === k.id}
                onClick={() => setKind(k.id)}
                className={`-mb-px shrink-0 border-b-2 py-3 text-sm font-medium transition-colors ${kind === k.id ? 'border-gold text-ivory' : 'border-transparent text-ash hover:text-ivory'}`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="py-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-8 lg:py-5">
            <Shelf kind={kind} selected={selected.id} owned={owned} onPick={(id) => setWorn((w) => ({ ...w, [kind]: id }))} />
          </div>

          <div className="border-t border-white/[0.08] bg-onyx px-5 py-4 lg:px-8 lg:py-5">
            <div className="flex items-center justify-between gap-5">
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-medium text-ivory">{selected.name}</h2>
                <p className="mt-0.5 text-sm leading-snug text-ash">{selected.desc}</p>
              </div>
              {isOwned ? (
                <p className="flex shrink-0 items-center gap-2 text-sm font-medium text-gold-bright"><Icon name="check" size={18} /> Yours</p>
              ) : (
                <button
                  onClick={() => { setDone(false); setBuying(selected); }}
                  disabled={!affordable}
                  className="shrink-0 rounded-xl bg-gold-gradient px-5 py-3 text-center font-semibold leading-tight text-obsidian transition-[filter] enabled:hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Get item
                  <span className="block font-mono text-xs font-medium">{selected.price} QTX</span>
                </button>
              )}
            </div>
            {!isOwned && !affordable && (
              <p className="mt-2 text-sm text-champagne">
                Your demo balance is too low. <button onClick={reset} className="text-gold underline underline-offset-4">Start over</button>
              </p>
            )}
          </div>
        </section>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setBuying(null)}
        aria-labelledby="buy-title"
        className="m-auto w-[min(92vw,420px)] rounded-2xl border border-white/10 bg-graphite p-0 text-ivory backdrop:bg-black/75"
      >
        {buying && (
          <div className="p-6">
            <div className="relative mb-5 h-44 overflow-hidden rounded-xl bg-raised">
              <Image src={buying.image} alt="" fill unoptimized sizes="400px" className={buying.kind === 'scene' ? 'object-cover object-[center_65%]' : 'object-contain p-3'} />
            </div>
            {done ? (
              <>
                <h2 id="buy-title" className="font-serif text-2xl font-medium">{buying.name} is yours</h2>
                <p className="mt-2 text-sm leading-relaxed text-ash">
                  In the real store, the item would now appear in your game account. This was a demo, so nothing was paid.
                </p>
                <button autoFocus onClick={() => dialog.current?.close()} className="mt-6 w-full rounded-xl bg-gold-gradient py-3 font-semibold text-obsidian">Keep browsing</button>
              </>
            ) : (
              <>
                <h2 id="buy-title" className="font-serif text-2xl font-medium">Get {buying.name}?</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  {([['Game', 'Galactic Idle Saga'], ['Sample price', `${buying.price} QTX`], ['Demo balance after', `${(balance - buying.price).toLocaleString('en-US')} QTX`]] as const).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4"><dt className="text-ash">{k}</dt><dd className="tabular-nums">{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button onClick={() => dialog.current?.close()} className="rounded-xl border border-white/15 py-3 font-medium hover:border-white/35">Cancel</button>
                  <button autoFocus onClick={() => { setOwned((o) => [...o, buying.id]); setDone(true); }} className="rounded-xl bg-gold-gradient py-3 font-semibold text-obsidian">Get item</button>
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}

// Images are served as-is (`unoptimized`) so the shelf and the stage share one
// cached file and a pick shows up at once.

/** The preview: everything currently picked, shown together in one scene. */
function Stage({ worn }: { worn: Record<StoreKind, string> }) {
  const [look, scene, companion, emblem] = [find(worn.look), find(worn.scene), find(worn.companion), find(worn.emblem)];
  return (
    <section
      aria-label={`Preview: ${look.name} with ${companion.name} in ${scene.name}`}
      className="relative min-h-0 flex-1 overflow-hidden bg-onyx"
    >
      <Image key={scene.id} src={scene.image} alt="" fill unoptimized priority sizes="(min-width:1024px) 55vw, 100vw" className="store-fade object-cover object-[center_72%]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30" />
      <div aria-hidden className="absolute bottom-[7%] left-1/2 h-[7%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-xl" />
      <div key={look.id} className="store-fade absolute bottom-[9%] left-[44%] h-[74%] w-[84%] -translate-x-1/2">
        <Image src={look.image} alt="" fill unoptimized priority sizes="(min-width:1024px) 45vw, 85vw" className="object-contain object-bottom" />
      </div>
      <div key={companion.id} className="store-fade absolute bottom-[5%] right-[4%] h-[27%] w-[36%]">
        <Image src={companion.image} alt="" fill unoptimized sizes="(min-width:1024px) 20vw, 36vw" className="object-contain object-bottom" />
      </div>
      <div className="absolute left-4 top-4 flex items-center gap-3 rounded-full border border-white/15 bg-obsidian/75 py-1.5 pl-1.5 pr-5 lg:left-8 lg:top-8">
        <span key={emblem.id} className="store-fade relative h-11 w-11">
          <Image src={emblem.image} alt="" fill unoptimized sizes="44px" className="object-contain" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-medium text-ivory">Your commander</span>
          <span className="block text-xs text-champagne">{emblem.name}</span>
        </span>
      </div>
    </section>
  );
}

function Shelf({ kind, selected, owned, onPick }: { kind: StoreKind; selected: string; owned: string[]; onPick: (id: string) => void }) {
  const scene = kind === 'scene';
  return (
    <ul className="store-scroll flex gap-3 overflow-x-auto px-5 pb-1 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0 xl:gap-4">
      {STORE_ITEMS.filter((i) => i.kind === kind).map((i) => {
        const on = i.id === selected;
        return (
          <li key={i.id} className="w-[132px] shrink-0 sm:w-[160px] lg:w-auto">
            <button
              onClick={() => onPick(i.id)}
              aria-pressed={on}
              className={`group block w-full overflow-hidden rounded-xl border text-left transition-colors ${on ? 'border-gold bg-raised' : 'border-white/[0.08] bg-graphite hover:border-white/25'}`}
            >
              <span className={`relative block ${scene ? 'aspect-[3/2] lg:aspect-[4/3]' : 'aspect-[3/2] lg:aspect-[5/4]'}`}>
                <Image src={i.image} alt="" fill unoptimized sizes="(min-width:1024px) 22vw, 45vw" className={scene ? 'object-cover object-[center_60%]' : 'object-contain p-2 lg:p-3'} />
              </span>
              <span className="flex flex-col px-3 pb-2.5 pt-2 lg:flex-row lg:items-baseline lg:justify-between lg:gap-2 lg:pb-3">
                <span className="text-sm font-medium leading-snug text-ivory">{i.name}</span>
                <span className={`shrink-0 text-xs tabular-nums ${owned.includes(i.id) ? 'text-gold-bright' : 'text-ash'}`}>
                  {owned.includes(i.id) ? 'Yours' : `${i.price} QTX`}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
