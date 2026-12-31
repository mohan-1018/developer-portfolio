import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Mohanram C | ECE Engineer & Developer Portfolio",
  description: "B.E. Electronics & Communication Engineering student building ESP32 IoT systems, AI/ML tools, and full-stack web apps.",
  openGraph: {
    title: "Mohanram C | ECE Engineer & Developer Portfolio",
    description: "Embedded IoT (ESP32), Machine Learning & Full-Stack Web Projects by @mohan-1018.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased font-[family-name:var(--font-jakarta)]`}
      >
        {children}
      </body>
    </html>
  );
}
