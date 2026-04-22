import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PlayProve ERP v3 | Coaching & Analytics',
  description: 'PlayProve Team ERP — Coaching Hub',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
        />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/style_v2.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
