import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { AuthProvider, StaffLink } from '@/components/auth';
import { Header, StoreProvider } from '@/components/store';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-jakarta' });

export const metadata: Metadata = {
  title: 'PG MART · Pearl Gardens Estate',
  description: 'Order from trusted shops around Pearl Gardens Estate.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
        <StoreProvider>
          <Header />
          <main className="wrap">{children}</main>
          <footer className="wrap foot"><StaffLink /></footer>
        </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
