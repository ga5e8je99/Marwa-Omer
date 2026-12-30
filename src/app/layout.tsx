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
  title: 'دعوة زفاف عمر ورحمة | 22 يناير 2027',
  description:
    'يسعدنا ويشرفنا تشاركونا فرحة عمر ورحمة. الجمعة 22 يناير 2027، الساعة 7 مساءً، قاعة ريفيرا — طريق البلاجات، الإسماعيلية.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    siteName: 'دعوة زفاف عمر ورحمة',
    url: 'https://omar-and-rahma.vercel.app',
    title: 'دعوة زفاف عمر ورحمة | 22 يناير 2027',
    description:
      'يسعدنا ويشرفنا تشاركونا فرحة عمر ورحمة. الجمعة 22 يناير 2027، الساعة 7 مساءً، قاعة ريفيرا — طريق البلاجات، الإسماعيلية.',
    images: [
      {
        url: '/og-card-2027.jpg',
        width: 1200,
        height: 630,
        alt: 'دعوة زفاف عمر ورحمة — الجمعة 22 يناير 2027، قاعة ريفيرا، الإسماعيلية',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دعوة زفاف عمر ورحمة | 22 يناير 2027',
    description:
      'يسعدنا ويشرفنا تشاركونا فرحة عمر ورحمة. الجمعة 22 يناير 2027، الساعة 7 مساءً، قاعة ريفيرا — الإسماعيلية.',
    images: ['/og-card-2027.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta property="og:image:secure_url" content="https://omar-and-rahma.vercel.app/og-card-2027.jpg" />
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
