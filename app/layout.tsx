
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Danny Qubain | International Business Advisor",
    template: "%s | Danny Qubain",
  },
  description:
    "Danny Qubain is an experienced international business advisor and deal maker specializing in mergers and acquisitions, real estate, and private lending.",
  openGraph: {
    title: "Danny Qubain | International Business Advisor",
    description:
      "Experience, vision, and strategic insight across international business, mergers and acquisitions, and real estate.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
