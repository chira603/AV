import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation, Footer } from "@/components/Navigation";
import Particles from "@/components/Particles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALGOVORTEX - Smart Trading Partner",
  description: "Advanced algorithmic trading solutions, bots, and real-time performance tracking. Professional trading for modern traders.",
  keywords: "algorithmic trading, trading bots, EA, expert advisors, trading automation, fintech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col trading-bg">
        {/* Pre-hydration theme initializer: applies theme class before React hydrates to avoid flash */}
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          try {
            const stored = localStorage.getItem('theme');
            const root = document.documentElement;
            if (stored === 'light') {
              root.classList.add('theme-light');
            } else if (stored === 'dark') {
              root.classList.add('theme-dark');
            } else {
              const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
              root.classList.add(prefersLight ? 'theme-light' : 'theme-dark');
            }
          } catch (e) { /* ignore */ }
        })();` }} />
        <Particles />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
