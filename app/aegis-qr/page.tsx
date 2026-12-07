import type { Metadata } from 'next';
import { faqJsonLd, seo } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import {
  ArrowRight,
  Camera,
  Cpu,
  Cloud,
  CheckCircle,
  CloudCheck,
  Coins,
  DeviceMobile,
  HandCoins,
  Lightning,
  Plus,
  Prohibit,
  ShieldCheck,
  WifiSlash,
} from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ScrollReveal';
import { QuickContact } from '@/components/QuickContact';
import { AegisAppIcon } from '@/components/art/LineEmblem';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = seo({
  path: '/aegis-qr',
  title: 'QR code payment for coin machines, no card terminal · Aegis QR',
  description:
    'Aegis QR lets customers pay a vacuum, air pump, laundry machine, massage chair or kiddie ride from their phone: scan, pay with Apple Pay, Google Pay or a credit card, and the machine starts. No app, no card terminal.',
});

// Aegis QR (gs-ssp docs/qr_box_design.md, docs/system_architecture.md §25):
// a small controller in the machine, a QR code on it, payment on the
// customer's phone through Nuvei online checkout. Owner, 2026-12-07: public
// now, no "coming soon" label, and payment methods are named, not the ones it
// doesn't take. Claims stay at what the design fixes: no start, no charge;
// offline machines can't be paid; one payment at a time; pulse-start machines.
// Not claimed: MDB vending, 4G, stored balance, prices, dates.
// "How it works inside" follows §25.3–25.8: the GoldSky EdgeNexus controller
// checks in over Wi-Fi, takes only commands we signed, sends coin pulses,
// reports at once; a start not reported within 20 s is reversed; commands
// expire; a power cut never starts a machine twice. Aegis QR needs our
// controller (owner, 2026-12-07).

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="caption-3 uppercase tracking-widest text-brand-dark dark:text-brand">{children}</p>;
}

const STEPS = [
  { icon: Camera, title: 'Scan', text: 'The customer points their phone camera at the code on the machine. A page opens; there is nothing to install.' },
  { icon: DeviceMobile, title: 'Pay', text: 'They pick a package and pay with Apple Pay, Google Pay or a credit card.' },
  { icon: CheckCircle, title: 'Go', text: 'The machine starts and the phone counts down the time bought.' },
];

const INSIDE: { icon: typeof Cpu; who: string; title: string; text: string }[] = [
  {
    icon: DeviceMobile,
    who: 'The customer’s phone',
    title: 'Picks and pays',
    text: 'Card details go into the payment processor’s secure form. They never pass through the machine or the controller.',
  },
  {
    icon: Cloud,
    who: 'Cael, the GoldSky cloud',
    title: 'Confirms, then sends a start',
    text: 'Only when the processor confirms the payment on our server does Cael queue a start for that machine, signed and valid for a few seconds.',
  },
  {
    icon: Cpu,
    who: 'GoldSky EdgeNexus controller',
    title: 'Starts the machine',
    text: 'It checks in with Cael every few seconds over Wi‑Fi, takes only commands we signed, and sends the machine the pulses a coin would.',
  },
  {
    icon: Lightning,
    who: 'Back to Cael',
    title: 'Reports at once',
    text: 'The controller says “started” the moment the pulses go out. No word within 20 seconds, and the payment is reversed.',
  },
];

const CONTROLLER = [
  'Wired to the machine’s coin input; the coin slot keeps working',
  'Holds no card data and no passwords to our systems; every message is signed both ways',
  'A start that arrives late, after the network was down, is thrown away, not run',
  'After a power cut it remembers what it already started and never starts it twice',
  'A small display shows that it is online and when a start is running',
  'Set up and managed in Cael: pulse width and count for each package, status, last check in',
];

const RULES = [
  { icon: HandCoins, title: 'No start, no charge', text: 'If the machine does not confirm it started, the payment is reversed automatically.' },
  { icon: WifiSlash, title: 'Offline means no payment', text: 'When a machine is offline the page says so and takes no money.' },
  { icon: Prohibit, title: 'One payment at a time', text: 'A second payment cannot start while the first is still running.' },
  { icon: ShieldCheck, title: 'Confirmed by the processor', text: 'A start is sent only after the payment is confirmed on our server, never on the phone’s word. Every command is signed.' },
  { icon: Coins, title: 'Coins keep working', text: 'Aegis QR adds a way to pay. The coin slot stays, and regulars carry on as before.' },
  { icon: CloudCheck, title: 'All in Cael', text: 'Each machine’s status, packages, pulse settings and sales sit next to your other GoldSky devices.' },
];

const MACHINES = ['Car wash vacuums', 'Air pumps', 'Laundry coin slots', 'Massage chairs', 'Kiddie rides', 'Self serve car wash bays'];

const COMPARE: { row: string; qr: string; terminal: string }[] = [
  { row: 'How customers pay', qr: 'Their own phone: Apple Pay, Google Pay or a credit card', terminal: 'Tap or insert a card at the terminal, or scan a member code' },
  { row: 'On the machine', qr: 'The GoldSky EdgeNexus controller inside and a QR code outside', terminal: 'A card terminal with a touchscreen' },
  { row: 'Talks the customer through', qr: 'On the customer’s phone', terminal: 'On the screen, with voice prompts' },
  { row: 'Best for', qr: 'Vacuums, air pumps, laundry, rides: machines where a terminal doesn’t pay for itself', terminal: 'Car wash bays and busy machines' },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What hardware do I need?',
    a: 'One GoldSky EdgeNexus controller in each machine, wired to its coin input, and the QR code on the front. Aegis QR works with our controller only; we set it up, and you manage it in Cael.',
  },
  {
    q: 'Do customers need an app?',
    a: 'No. The phone camera opens a web page from the code on the machine. They pay there with Apple Pay, Google Pay or a credit card.',
  },
  {
    q: 'What if the machine doesn’t start?',
    a: 'The payment counts only once the machine confirms it started. If it doesn’t, the payment is reversed automatically, with nothing for you or the customer to do.',
  },
  {
    q: 'Will it work with my machines?',
    a: 'Aegis QR starts a machine the way a coin does, with pulses, so it suits vacuums, air pumps, laundry coin slots, massage chairs, kiddie rides and wash bays. Tell us the make and model and we will confirm.',
  },
  {
    q: 'Do I keep the coin slot?',
    a: 'Yes. Aegis QR adds phone payment next to coins; it doesn’t replace them.',
  },
  {
    q: 'Where do I see the money?',
    a: 'In Cael, the GoldSky cloud: each machine’s status, payments and daily totals, next to your other GoldSky devices. Payments settle into your own merchant account.',
  },
  {
    q: 'Which languages does the pay page speak?',
    a: 'English, French, Chinese and Arabic.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on how many machines you have and where they are. Tell us about your site and we will send a written quote.',
  },
];

/** A drawing of the pay page: machine name, packages, a wallet button. */
function PhoneDrawing() {
  return (
    <div
      role="img"
      aria-label="Drawing of the Aegis QR pay page on a phone: Vacuum 2, three packages, and a pay button"
      className="w-[46%] max-w-[240px] rounded-[2rem] border-[6px] border-[#1F1A14] bg-white p-3 shadow-xl"
    >
      <div aria-hidden className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#1F1A14]/15" />
      <div aria-hidden className="space-y-2.5 text-[#1F1A14]">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8A7F70]">Aegis QR</p>
        <p className="text-lg font-bold leading-tight">Vacuum 2</p>
        <p className="flex items-center gap-1.5 text-[11px] text-[#2F7D4F]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2F7D4F]" /> Ready
        </p>
        {[
          ['$2', '4 min'],
          ['$3', '7 min'],
          ['$5', '12 min'],
        ].map(([p, t], i) => (
          <div
            key={p}
            className={`flex items-baseline justify-between rounded-xl border px-3 py-2.5 ${i === 1 ? 'border-brand bg-brand/10' : 'border-[#E8E1D6]'}`}
          >
            <span className="text-xl font-bold">{p}</span>
            <span className="text-sm font-semibold text-[#6B6255]">{t}</span>
          </div>
        ))}
        <div className="rounded-xl bg-[#1F1A14] py-2.5 text-center text-sm font-semibold text-white">Pay $3</div>
        <p className="text-center text-[9px] leading-snug text-[#8A7F70]">Machine didn’t start? Your money comes back automatically.</p>
      </div>
    </div>
  );
}

/** The plate on the machine. Its code opens this page. */
function PlateDrawing() {
  return (
    <div className="w-[40%] max-w-[200px] rounded-2xl border border-line bg-white p-4 text-center text-[#1F1A14] shadow-md">
      <p className="text-[11px] font-bold uppercase tracking-widest">Scan to pay</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/aegis-qr-plate.svg" alt="QR code (opens this page)" className="mx-auto mt-3 w-full" />
      <p className="mt-3 text-[10px] font-semibold text-[#6B6255]">Apple Pay · Google Pay · Credit card</p>
      <p className="mt-1 font-mono text-[10px] text-[#8A7F70]">Vacuum 2</p>
    </div>
  );
}

export default function AegisQrPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero */}
      <section aria-labelledby="aegis-qr-title" className="overflow-hidden px-4 pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-12 lg:grid-cols-[6fr_5fr]">
          <ScrollReveal>
            <div className="flex items-center gap-3">
              <AegisAppIcon app="qr" className="h-10 w-10" />
              <Eyebrow>Aegis QR · new</Eyebrow>
            </div>
            <h1 id="aegis-qr-title" className="heading-1 mt-5 max-w-[680px] text-balance">
              Phone payments for every coin machine, no card terminal needed
            </h1>
            <p className="body-2 mt-6 max-w-[680px] text-pretty text-ink-soft">
              Our own EdgeNexus controller goes inside the machine and a QR code goes on the front. Customers scan it,
              pay with Apple Pay, Google Pay or a credit card, and the machine starts. They install nothing, and you
              buy no card terminal.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="#talk">
                Talk to us about Aegis QR <ArrowRight size={18} weight="bold" />
              </Button>
              <a href="#how" className="body-5 group inline-flex items-center gap-1 text-brand-dark">
                How it works
                <ArrowRight size={14} weight="bold" className="transition-transform duration-300 ease-gs group-hover:translate-x-1" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="flex items-center justify-center gap-6 rounded-3xl bg-brand-light px-6 py-10 md:py-14">
              <PlateDrawing />
              <PhoneDrawing />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How it works */}
      <section id="how" aria-labelledby="how-title" className="scroll-mt-24 border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <ScrollReveal className="max-w-[680px]">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title" className="heading-3 mt-3 text-balance">
              Scan, pay, go
            </h2>
          </ScrollReveal>
          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <ScrollReveal delay={i * 100} className="h-full rounded-2xl border border-line bg-panel p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="font-serif text-5xl leading-none text-brand">
                      {i + 1}
                    </span>
                    <s.icon size={28} className="text-brand" />
                  </div>
                  <h3 className="title-1 mt-6">{s.title}</h3>
                  <p className="body-6 mt-2 text-pretty text-ink-soft">{s.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Inside: phone, cloud, controller, machine */}
      <section aria-labelledby="inside-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <ScrollReveal className="max-w-[680px]">
            <Eyebrow>How it works inside</Eyebrow>
            <h2 id="inside-title" className="heading-3 mt-3 text-balance">
              The phone pays, the cloud confirms, our controller starts the machine
            </h2>
            <p className="body-3 mt-4 text-pretty text-ink-soft">
              Aegis QR is three GoldSky pieces working together: the pay page, Cael in the cloud, and the EdgeNexus
              controller in the machine. The money and the start are tied together, so one never happens without the
              other.
            </p>
          </ScrollReveal>
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INSIDE.map((s, i) => (
              <li key={s.title} className="relative">
                <ScrollReveal delay={i * 80} className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6">
                  <div className="flex items-center justify-between">
                    <s.icon size={28} className="text-brand" />
                    <span aria-hidden className="caption-4 text-ink-mute">
                      {i + 1} / {INSIDE.length}
                    </span>
                  </div>
                  <p className="caption-4 mt-6 uppercase tracking-widest text-ink-mute">{s.who}</p>
                  <h3 className="title-1 mt-1">{s.title}</h3>
                  <p className="body-6 mt-2 text-pretty text-ink-soft">{s.text}</p>
                </ScrollReveal>
                {i < INSIDE.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    size={18}
                    weight="bold"
                    className="absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-paper text-brand lg:block"
                  />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12 grid grid-cols-1 gap-10 rounded-3xl bg-brand-light p-6 md:p-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <ScrollReveal>
              <div className="flex items-center gap-3">
                <Cpu size={28} className="text-brand-dark dark:text-brand" />
                <p className="caption-3 uppercase tracking-widest text-brand-dark dark:text-brand">GoldSky hardware</p>
              </div>
              <h3 className="heading-5 mt-4 text-balance text-ink">Aegis QR runs on our EdgeNexus controller</h3>
              <p className="body-5 mt-3 text-pretty text-ink-soft">
                One controller goes in each machine. It is GoldSky’s own board and firmware, made for machines that work
                alone, and Aegis QR works with it only.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <ul className="body-5 space-y-3 text-ink-soft">
                {CONTROLLER.map((c) => (
                  <li key={c} className="flex gap-3">
                    <CheckCircle aria-hidden size={20} weight="fill" className="mt-0.5 shrink-0 text-brand-dark dark:text-brand" />
                    {c}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section aria-labelledby="rules-title" className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <ScrollReveal className="max-w-[680px]">
            <Eyebrow>Built for machines that work alone</Eyebrow>
            <h2 id="rules-title" className="heading-3 mt-3 text-balance">
              The customer never pays for a machine that didn’t start
            </h2>
          </ScrollReveal>
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r, i) => (
              <li key={r.title}>
                <ScrollReveal delay={(i % 3) * 60}>
                  <r.icon size={26} className="text-brand" />
                  <h3 className="title-2 mt-4">{r.title}</h3>
                  <p className="body-6 mt-2 text-pretty text-ink-soft">{r.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Machines and the choice between QR and a terminal */}
      <section aria-labelledby="fit-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <ScrollReveal>
              <Eyebrow>Which machines</Eyebrow>
              <h2 id="fit-title" className="heading-3 mt-3 text-balance">
                Anything a coin starts
              </h2>
              <p className="body-3 mt-4 text-pretty text-ink-soft">
                Aegis QR starts the machine with the same pulses a coin sends, so most coin machines need no rewiring.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {MACHINES.map((m) => (
                  <li key={m} className="body-6 rounded-full border border-line bg-panel px-4 py-2 text-ink-soft">
                    {m}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={120} className="min-w-0">
              <h3 className="title-1">Aegis QR or an Aegis card terminal?</h3>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] border-y border-line text-left">
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="caption-4 py-3 pr-4 uppercase tracking-widest text-ink-mute">
                        <span className="sr-only">Question</span>
                      </th>
                      <th scope="col" className="title-2 py-3 pr-4">
                        Aegis QR
                      </th>
                      <th scope="col" className="title-2 py-3">
                        <a href="/solutions/unattended" className="underline-offset-4 hover:underline">
                          Aegis terminal
                        </a>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {COMPARE.map((c) => (
                      <tr key={c.row}>
                        <th scope="row" className="body-6 py-4 pr-4 align-top font-semibold text-ink">
                          {c.row}
                        </th>
                        <td className="body-6 py-4 pr-4 align-top text-ink-soft">{c.qr}</td>
                        <td className="body-6 py-4 align-top text-ink-soft">{c.terminal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="body-6 mt-4 text-ink-soft">Both run in Cael, so one site can mix them: a terminal at the bay, QR at the vacuum.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <ScrollReveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-title" className="heading-3 mt-3 text-balance">
              What operators ask us
            </h2>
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
      <section id="talk" aria-labelledby="talk-title" className="scroll-mt-24 px-4 py-24">
        <ScrollReveal>
          <div className="mx-auto grid max-w-content grid-cols-1 gap-12 rounded-2xl bg-night px-6 py-12 dark:ring-1 dark:ring-inset dark:ring-white/10 md:px-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 id="talk-title" className="heading-2 text-balance text-cream">
                Put phone payments on your machines
              </h2>
              <p className="body-3 mt-4 text-pretty text-[#B9AF9E]">
                Tell us what machines you run, how many, and where. We will confirm they fit and send a written quote.
              </p>
            </div>
            <QuickContact
              defaultSite="Vending or partner machines"
              messageHint="Which machines (vacuum, air pump, laundry, rides...), how many, and where"
              submitLabel="Send"
            />
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
