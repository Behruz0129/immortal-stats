import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Immortal Tournament Statistics",
  description:
    "Mobile Legends tournament stats — hero picks, bans, win rates, and match history for Immortal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
