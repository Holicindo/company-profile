import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { OrganizationSchema } from '@/components/seo/StructuredData';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Holic | Food Machinery, Refrigerator & Showcase', template: '%s | Holic' },
  description: 'Holicindo – solusi mesin produksi makanan berkualitas tinggi. Food Machinery, Refrigerator, Showcase, Blast Freezer, Ice Maker.',
  keywords: ['food machinery', 'mesin makanan', 'refrigerator industri', 'showcase', 'holicindo', 'blast freezer'],
  metadataBase: new URL('https://holicindo.com'),
  openGraph: { type: 'website', locale: 'id_ID', url: 'https://holicindo.com', siteName: 'Holicindo' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={roboto.variable}>
      <body className={roboto.className}>
        <OrganizationSchema />
        <PublicLayout>{children}</PublicLayout>
      </body>
    </html>
  );
}
