import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#14332f',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://omar-and-rahma.vercel.app'),
  title: 'Omar & Rahma — Wedding Invitation | 22 January 2027',
  description:
    'Omar and Rahma invite you to share their wedding. Friday, 22 January 2027 at 7:00 PM, Rivera & lereve wedding hall, El Balajat Road, Ismailia.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    siteName: 'Omar & Rahma',
    url: 'https://omar-and-rahma.vercel.app',
    title: 'Omar & Rahma — Wedding Invitation | 22 January 2027',
    description:
      'Omar and Rahma invite you to share their wedding. Friday, 22 January 2027 at 7:00 PM, Rivera & lereve wedding hall, El Balajat Road, Ismailia.',
    images: [
      {
        url: '/og-card-2027-en.jpg',
        width: 1200,
        height: 630,
        alt: 'Omar and Rahma — wedding invitation, 22 January 2027, Rivera & lereve wedding hall',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Omar & Rahma — Wedding Invitation | 22 January 2027',
    description:
      'Omar and Rahma invite you to share their wedding. Friday, 22 January 2027 at 7:00 PM, Rivera & lereve wedding hall, El Balajat Road, Ismailia.',
    images: ['/og-card-2027-en.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <meta property="og:image:secure_url" content="https://omar-and-rahma.vercel.app/og-card-2027-en.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@400;500;600;700;800;900&family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#05222a] text-[#3f4a45] antialiased"
      >
        {children}
      </body>
    </html>
  );
}
