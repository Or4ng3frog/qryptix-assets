import type { Metadata } from 'next';
import { LegalLayout, H2, P } from '@/components/LegalLayout';
import { OPERATOR, SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Impressum — Qryptix',
  description: 'Anbieterkennzeichnung / legal notice for the Qryptix website.',
};

export default function ImpressumPage() {
  return (
    <LegalLayout title="Impressum" updated="26 December 2026" draft={false}>
      <div lang="de">
        <H2>Angaben gemäß § 5 DDG</H2>
        <P>
          {OPERATOR.name}<br />
          {OPERATOR.business}<br />
          {OPERATOR.street}<br />
          {OPERATOR.city}<br />
          {OPERATOR.country}
        </P>
        <H2>Kontakt</H2>
        <P>
          Telefon: <a href={`tel:${OPERATOR.phone.replace(/\s/g, '')}`} className="text-gold hover:underline">{OPERATOR.phone}</a><br />
          E-Mail: <a href={`mailto:${OPERATOR.email}`} className="text-gold hover:underline">{OPERATOR.email}</a>
        </P>
        <H2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</H2>
        <P>{OPERATOR.name}, {OPERATOR.street}, {OPERATOR.city}</P>
        <H2>Verbraucherstreitbeilegung</H2>
        <P>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </P>
        <H2>Hinweis zum Projektstatus</H2>
        <P>
          {SITE.name} befindet sich in Vorbereitung. Über diese Website werden derzeit keine Token verkauft und
          keine Zahlungen angenommen.
        </P>
      </div>
    </LegalLayout>
  );
}
