import type { Metadata } from 'next';
import { StoreDemo } from '@/components/store/StoreDemo';
import { WaitlistForm } from '@/components/sections/WaitlistForm';
import { DeveloperPitch } from '@/components/store/DeveloperPitch';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Item store demo — Qryptix',
  description: 'Try a demo of the planned Qryptix item store: preview cosmetic items for Galactic Idle Saga before choosing them. Nothing is for sale.',
};

export default function StorePage() {
  return (
    <>
      <main>
        <StoreDemo />
        <section className="border-t border-white/[0.08]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
            <div>
              <h2 className="font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl">Want to know when it gets real?</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ash">
                The game is in development and the store above is a demo. Leave your email and we will write when there is
                something you can actually use.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
        <DeveloperPitch />
      </main>
      <Footer />
    </>
  );
}
