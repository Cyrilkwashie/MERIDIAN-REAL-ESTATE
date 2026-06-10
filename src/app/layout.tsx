import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meridian — Properties of Distinction",
  description:
    "A curated portfolio of exceptional residential properties across the United States.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${GeistSans.variable}`}>
      <body className={`${GeistSans.className} overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}
