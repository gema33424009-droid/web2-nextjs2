import type { Metadata } from 'next';
import Navbar from './_components/Navbar';

export const metadata: Metadata = {
  title: 'Blog App',
  description: 'Next.js Routing Learning',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'sans-serif' }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}