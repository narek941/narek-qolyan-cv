import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Noto_Sans_Armenian, Onest } from "next/font/google";

import { LanguageProvider } from "@/features/language-switcher/LanguageContext";
import { SmoothScrollProvider } from "@/shared/lib/smooth-scroll";

import "./globals.css";

const sans = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const armenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  variable: "--font-armenian",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Narek Kolyan · Senior Frontend Engineer",
  description:
    "Senior frontend engineer in Yerevan building web and mobile products with React, React Native and TypeScript.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${sans.variable} ${armenian.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="overflow-x-hidden font-sans" suppressHydrationWarning>
        <SmoothScrollProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
