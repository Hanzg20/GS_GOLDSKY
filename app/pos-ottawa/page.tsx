import type { Metadata } from 'next';
import { ADDRESS, MAPS_URL, PHONE, faqJsonLd, seo } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import {
  ArrowRight,
  Car,
  ChatsCircle,
  MapPin,
  Phone,
  Plus,
  Storefront,
  Translate,
  Wrench,
} from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ScrollReveal';
import { QuickContact } from '@/components/QuickContact';
import { Screen } from '@/components/OureaTour';
import { CounterPOSDual } from '@/components/Devices';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = seo({
  path: '/pos-ottawa',
  title: 'POS System in Ottawa · Restaurant and Retail POS | GoldSky',
  description:
    'A POS system for Ottawa restaurants and shops, from a team in Kanata: we demo at your store, install, train your staff and answer the phone. QR ordering, online ordering and card payment.',
  image: { url: '/images/ourea/og-ourea.jpg', width: 1200, height: 630, alt: 'Ourea POS at the counter and QR ordering on a guest’s phone' },
});

// The local landing page for searches like "Ottawa POS". Every fact is one
// the site already states elsewhere: the office and phone (Google Business
// Profile), demos at the store outside busy hours, install and training
// (/ourea), guest languages (/ourea FAQ), the Kanata car wash (/case-studies).
// No prices and never "no monthly fees" or "no contracts".

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="caption-3 uppercase tracking-widest text-brand-dark dark:text-brand">{children}</p>;
}

const shot = (name: string, alt: string, h = 795) => ({ src: `/images/ourea/${name}.webp`, alt, w: 1600, h });

const LOCAL = [
  {
    icon: Storefront,
    title: 'We come to your store',
    text: 'We bring a tablet and a terminal and show Ourea with your own menu, outside your busy hours.',
  },
  {
    icon: Wrench,
    title: 'We install and train',
    text: 'Menu, prices and dish photos loaded before you open. We set up the devices and train your staff on site.',
  },
  {
    icon: Phone,
    title: 'Someone answers',
    text: `Our office is on Terry Fox Drive in Kanata. Call ${PHONE.display}, Monday to Friday, 9:00 to 18:00.`,
  },
  {
    icon: Translate,
    title: 'English, French and more',
    text: 'Guests order in English, French, Chinese or Arabic on Ourea Scan. Our team supports you in English and Mandarin.',
  },
];

const PIECES = [
  { name: 'Ourea POS', text: 'Checkout at the counter on a SUNMI desktop POS, an Android tablet or a terminal.' },
  { name: 'Iris', text: 'The handheld POS: take orders and payment at the table or in the line.' },
  { name: 'Ourea Scan', text: 'QR code ordering at the table, straight to the kitchen.' },
  { name: 'Online ordering', text: 'Your own page for pickup and delivery, on the same order board.' },
  { name: 'Card payment', text: 'Chip and tap at the counter and the table, settled into your own merchant account.' },
  { name: 'Cael', text: 'Sales reports, menus and prices for every store, from any browser.' },
];

const AREAS = ['Kanata', 'Stittsville', 'Nepean', 'Barrhaven', 'Downtown and the Glebe', 'Westboro', 'Vanier', 'Orléans'];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Do you install the POS in my store in Ottawa?',
    a: 'Yes. We set up the counter, terminals and printers in your store, load your menu and prices, and train your staff before you open with it.',
  },
  {
    q: 'Where are you, and can I call someone?',
    a: `Our office is at ${ADDRESS}. Call ${PHONE.display} or write to info@goldsky.ca, Monday to Friday, 9:00 to 18:00 Eastern. We reply within one business day.`,
  },
  {
    q: 'Can my guests order in French?',
    a: 'Yes. Ourea Scan, the QR ordering, lets guests choose English, French, Chinese or Arabic on their own phone.',
  },
  {
    q: 'Does it handle Ontario HST?',
    a: 'Each product carries its own tax rate, set in Cael, so items taxed differently are handled on the same receipt.',
  },
  {
    q: 'Which stores is it for?',
    a: 'Quick service and dine in restaurants, cafés and shops that scan and sell. Selling fresh food by weight is still in development.',
  },
  {
    q: 'Can I keep the terminal I already have?',
    a: 'Ourea runs on SUNMI desktop POS such as the D3 Pro, WizarPOS Q2, Q3 Pro and Q3mini, and terminals from PAX and ID TECH. Tell us the model and we will confirm it before you buy anything.',
  },
  {
    q: 'What happens if the internet drops?',
    a: 'Menus, prices and settings stay on the terminal, and sales are sent once the connection is back. Card payments need a connection unless you switch on offline card sales for that terminal.',
  },
  {
    q: 'How much does a POS cost?',
    a: 'It depends on your store and the devices you need. We come by, look at your counter and send a written quote.',
  },
];

export default function PosOttawaPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero */}
      <section aria-labelledby="pos-ottawa-title" className="overflow-hidden px-4 pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-12 lg:grid-cols-[6fr_5fr]">
          <ScrollReveal>
            <Eyebrow>POS system · Ottawa</Eyebrow>
            <h1 id="pos-ottawa-title" className="heading-1 mt-5 max-w-[680px] text-balance">
              A POS for Ottawa restaurants and shops, set up by a local team
            </h1>
            <p className="body-2 mt-6 max-w-[680px] text-pretty text-ink-soft">
              Ourea is our point of sale system: checkout at the counter, a handheld for the floor, QR ordering at
              the table and your own online ordering page. We are based in Kanata, and we come to your store to set
              it up.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="#talk">
                Book a demo at your store <ArrowRight size={18} weight="bold" />
              </Button>
              <a href={PHONE.href} className="body-5 inline-flex items-center gap-2 text-brand-dark">
                <Phone size={16} weight="bold" /> {PHONE.display}
              </a>
            </div>
            <p className="body-6 mt-8 flex items-start gap-2 border-t border-line pt-6 text-ink-mute">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
              <a href={MAPS_URL} className="underline-offset-4 hover:underline">
                {ADDRESS}
              </a>
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="relative rounded-3xl bg-brand-light px-6 pb-8 pt-10 md:px-10 md:pb-10 md:pt-14">
              <CounterPOSDual
                eager
                s={shot('counter', 'Ourea POS on a dual screen desktop POS: the cart and dishes by category')}
                guest={{ src: '/images/ourea/eye-tip-wide.webp', alt: 'The guest display: the total and the tip choice', w: 640, h: 400 }}
                className="w-full"
              />
              <Screen
                eager
                phone
                s={{ src: '/images/ourea/scan-menu.webp', alt: 'QR ordering on a guest’s phone: the demo restaurant’s menu', w: 585, h: 1266 }}
                className="absolute bottom-6 left-6 w-[20%] md:left-8"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why local */}
      <section aria-labelledby="local-title" className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <ScrollReveal className="max-w-[680px]">
            <Eyebrow>Close by</Eyebrow>
            <h2 id="local-title" className="heading-3 mt-3 text-balance">
              A POS company you can drive to
            </h2>
            <p className="body-3 mt-4 text-pretty text-ink-soft">
              When the lunch rush starts and something looks wrong, you want a person in your city, not a ticket
              queue.
            </p>
          </ScrollReveal>
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOCAL.map((l, i) => (
              <li key={l.title}>
                <ScrollReveal delay={i * 80} className="h-full rounded-2xl border border-line bg-panel p-6">
                  <l.icon size={28} className="text-brand" />
                  <h3 className="title-1 mt-6">{l.title}</h3>
                  <p className="body-6 mt-2 text-pretty text-ink-soft">{l.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What you get */}
      <section aria-labelledby="pieces-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <ScrollReveal>
            <Eyebrow>What you get</Eyebrow>
            <h2 id="pieces-title" className="heading-3 mt-3 text-balance">
              Restaurant and retail POS, QR ordering and online ordering
            </h2>
            <p className="body-3 mt-4 text-pretty text-ink-soft">
              One menu and one set of numbers, from the counter to the guest’s phone. Start with the counter and
              add the rest when you need it.
            </p>
            <a href="/ourea" className="body-5 group mt-6 inline-flex items-center gap-1 text-brand-dark">
              See every screen of Ourea
              <ArrowRight size={14} weight="bold" className="transition-transform duration-300 ease-gs group-hover:translate-x-1" />
            </a>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <dl className="divide-y divide-line border-y border-line">
              {PIECES.map((p) => (
                <div key={p.name} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="title-2">{p.name}</dt>
                  <dd className="body-5 text-pretty text-ink-soft">{p.text}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>

      {/* Areas and local work */}
      <section aria-labelledby="areas-title" className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <Eyebrow>Where we work</Eyebrow>
            <h2 id="areas-title" className="heading-3 mt-3 text-balance">
              Across Ottawa, from our office in Kanata
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <li key={a} className="body-6 rounded-full border border-line bg-panel px-4 py-2 text-ink-soft">
                  {a}
                </li>
              ))}
            </ul>
            <p className="body-5 mt-6 text-pretty text-ink-soft">
              Somewhere else around Ottawa? Ask us; we usually say yes.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <a
              href="/case-studies"
              className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 ease-gs hover:border-brand md:p-8"
            >
              <Car size={28} className="text-brand" />
              <p className="caption-4 mt-6 uppercase tracking-widest text-ink-mute">Case study · Kanata</p>
              <h3 className="heading-5 mt-2">A self serve car wash that takes cards at every bay</h3>
              <p className="body-5 mt-3 flex-1 text-pretty text-ink-soft">
                Customers pay at the bay and the vacuum by card, phone or member code, with nobody behind the
                counter, through an Ottawa winter.
              </p>
              <span className="body-5 mt-6 inline-flex items-center gap-1 text-brand-dark">
                Read the story
                <ArrowRight size={14} weight="bold" className="transition-transform duration-300 ease-gs group-hover:translate-x-1" />
              </span>
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <ScrollReveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-title" className="heading-3 mt-3 text-balance">
              What Ottawa store owners ask us
            </h2>
            <p className="body-5 mt-4 flex items-center gap-2 text-ink-soft">
              <ChatsCircle size={18} className="text-brand" /> Something else?{' '}
              <a href={PHONE.href} className="text-brand-dark underline underline-offset-4">
                Call us
              </a>
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-2">
                  <summary className="title-2 flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-3 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus size={18} className="shrink-0 text-ink-mute transition-transform duration-300 ease-gs group-open:rotate-45" />
                  </summary>
                  <p className="body-3 pb-4 pr-8 text-pretty text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section id="talk" aria-labelledby="talk-title" className="scroll-mt-24 px-4 pb-24">
        <ScrollReveal>
          <div className="mx-auto grid max-w-content grid-cols-1 gap-12 rounded-2xl bg-night px-6 py-12 dark:ring-1 dark:ring-inset dark:ring-white/10 md:px-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 id="talk-title" className="heading-2 text-balance text-cream">
                See it at your own counter
              </h2>
              <p className="body-3 mt-4 text-pretty text-[#B9AF9E]">
                Tell us about your store. We bring a tablet and a terminal, outside your busy hours, anywhere in
                Ottawa.
              </p>
              <a href={PHONE.href} className="body-3 mt-6 inline-flex items-center gap-2 text-cream">
                <Phone size={18} /> {PHONE.display}
              </a>
            </div>
            <QuickContact
              defaultSite="Dine in restaurant"
              messageHint="Your kind of store, where in Ottawa, and how customers pay today"
              submitLabel="Book a demo"
            />
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
