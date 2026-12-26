import type { Metadata } from 'next';
import { StoreDemo } from '@/components/store/StoreDemo';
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
        <DeveloperPitch />
      </main>
      <Footer />
    </>
  );
}
