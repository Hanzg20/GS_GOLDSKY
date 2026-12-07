import type { Metadata } from 'next';
import { seo } from '@/lib/seo';

export const metadata: Metadata = seo({
  path: '/review-card',
  title: 'Review card · GoldSky',
  description: 'A printable card that asks customers for a Google review of GoldSky.',
  noindex: true,
});

// A card to print and leave at the counter or hand over at install. The QR
// code holds goldsky.ca/review, which public/_redirects sends to the Google
// "write a review" page for the business profile, so the card stays good if
// that link ever changes. Google's rules: ask every customer the same way,
// no rewards for reviews, never ask for good ones only.

function Card() {
  return (
    <div className="review-card flex w-[90mm] flex-col items-center rounded-2xl border border-line bg-white px-6 py-7 text-center text-[#1F1A14]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/goldsky-logo.png" alt="GoldSky" width={36} height={36} />
      <p className="mt-3 text-lg font-bold leading-snug">How did we do?</p>
      <p className="mt-1 text-sm leading-snug">Tell other Ottawa businesses in a Google review.</p>
      <p className="mt-1 text-sm leading-snug">用得怎么样？欢迎在 Google 上留个评价。</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/review-qr.svg" alt="QR code for goldsky.ca/review" className="mt-5 h-[42mm] w-[42mm]" />
      <p className="mt-3 font-mono text-sm font-semibold tracking-wide">goldsky.ca/review</p>
      <p className="mt-4 text-xs text-[#6B6255]">GoldSky Technologies · (613) 452-0527</p>
    </div>
  );
}

export default function ReviewCardPage() {
  return (
    <section className="px-4 pb-24 pt-32">
      <style>{`
        @page { size: A4; margin: 12mm; }
        @media print {
          header, footer, .no-print { display: none !important; }
          main { padding: 0 !important; }
          body { background: #fff !important; }
          .review-card { break-inside: avoid; }
        }
      `}</style>
      <div className="no-print mx-auto mb-10 max-w-content">
        <h1 className="heading-4">Review card</h1>
        <p className="body-5 mt-2 max-w-[640px] text-ink-soft">
          Print this page (Ctrl+P) and cut out the cards. The QR code opens the Google review page for
          GoldSky. Ask every customer the same way, and don’t offer anything in return: Google removes
          reviews that were paid for or only asked of happy customers.
        </p>
      </div>
      <div className="mx-auto grid w-fit grid-cols-1 gap-6 sm:grid-cols-2">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </section>
  );
}
