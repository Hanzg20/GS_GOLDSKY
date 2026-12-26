import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { OureaDownload } from '@/components/OureaDownload';
import { OUREA_WINDOWS } from '@/lib/ourea';
import { SITE, seo } from '@/lib/seo';

export const metadata: Metadata = seo({
  path: '/ourea/download',
  title: 'Download Ourea · Try the restaurant POS free on Windows',
  description:
    'Try Ourea on your own Windows computer: a sample restaurant with tables, orders, split bills and payment is ready inside. No sign up. 餐馆收银系统 Windows 版免费试用。',
  image: { url: '/images/ourea/og-ourea.jpg', width: 1200, height: 630, alt: 'The devices Ourea runs on, on a restaurant counter, each showing its real screen' },
});

export default function OureaDownloadPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Ourea',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Windows 10, Windows 11',
          softwareVersion: OUREA_WINDOWS.version,
          url: `${SITE}/ourea/download`,
          publisher: { '@id': `${SITE}/#business` },
        }}
      />
      <OureaDownload />
    </>
  );
}
