import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { AppLayout } from '@/components/layout/app-layout';
import { Toaster } from '@/components/ui/toaster';
import { VulnerabilityProvider } from '@/contexts/vulnerability-context';

export const metadata: Metadata = {
  title: 'CyberSentinel AI',
  description: 'An autonomous cyber threat intelligence platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400..800;1,400..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-code antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <VulnerabilityProvider>
            <AppLayout>{children}</AppLayout>
            <Toaster />
          </VulnerabilityProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
