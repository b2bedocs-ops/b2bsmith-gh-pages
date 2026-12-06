import "./globals.css";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'B2B eDocs',
  description: 'B2B eDocs streamlines the transmission of your supply chain and medical documents with end-to-end automation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
