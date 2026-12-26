'use client';

import { GAMING } from '@/lib/config';
import { Stagger, StaggerItem, Reveal } from '@/components/motion';
import { SectionHeading } from './SectionHeading';
import { Icon } from '../Icon';

export function GameUtility() {
  return (
    <section id="games" className="mx-auto max-w-7xl px-6 py-20 sm:py-28 scroll-mt-24">
      <SectionHeading tag="Planned use in games" title={<>A token you can <span className="italic text-gold-sheen">play with.</span></>} subtitle={GAMING.intro} />

      <Stagger className="grid gap-5 lg:grid-cols-3" gap={0.08}>
        {GAMING.steps.map((s, i) => (
          <StaggerItem key={s.title} className="h-full rounded-3xl glass-luxe p-7">
            <div className="flex items-center justify-between mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 border border-gold/20 text-gold">
                <Icon name={s.icon} size={22} />
              </div>
              <span className="font-mono text-sm text-taupe">{i + 1}</span>
            </div>
            <h3 className="font-serif text-xl font-medium text-ivory mb-2">{s.title}</h3>
            <p className="font-grotesk text-sm leading-relaxed text-ash">{s.desc}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-gold/15 bg-gold/10 md:grid-cols-2">
        {[
          { h: 'What QTX would unlock', items: GAMING.unlocks, icon: 'check', cls: 'text-gold' },
          { h: 'What stays off limits', items: GAMING.limits, icon: 'lock', cls: 'text-taupe' },
        ].map((col) => (
          <div key={col.h} className="bg-onyx p-7 sm:p-8">
            <h3 className="font-serif text-lg font-medium text-ivory mb-4">{col.h}</h3>
            <ul className="space-y-3">
              {col.items.map((t) => (
                <li key={t} className="flex gap-3 text-sm leading-relaxed text-ash">
                  <Icon name={col.icon} size={16} className={`mt-0.5 shrink-0 ${col.cls}`} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>

      <div className="mt-8 flex flex-col items-center gap-5 text-center">
        <p className="max-w-2xl text-sm leading-relaxed text-taupe">{GAMING.status}</p>
        <div className="flex flex-wrap justify-center gap-3">
        <a href="/store" className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 font-grotesk text-sm font-semibold text-obsidian transition-[filter] hover:brightness-105">
          Try the demo store <Icon name="arrow" size={15} />
        </a>
        <a href={GAMING.gameUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/25 px-6 py-3 font-grotesk text-sm font-medium text-ivory transition-colors hover:border-gold/60 hover:bg-gold/5">
          Visit {GAMING.gameName} <Icon name="external" size={15} />
        </a>
        </div>
      </div>
    </section>
  );
}
