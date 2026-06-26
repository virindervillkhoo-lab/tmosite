import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";

/*
  Baloo 2 — display font for h1 and h2 only.
  Rounded, expressive, child-friendly. Never used for body copy or labels.
  Variable font: supports wght 400–800 without separate files.
*/
const baloo2 = Baloo_2({
  variable: "--font-baloo2",
  subsets: ["latin"],
});

/*
  Nunito — body and UI font everywhere else.
  Rounded terminals, highly readable at small sizes, warm without being silly.
  Variable font: supports wght 200–900.
*/
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://themotleyotters.com"),
  title: "The Motley Otters",
  description:
    "Joyful enrichment programs for toddlers and young children in Chandivali, Mumbai. Creativity, curiosity and movement, every week.",
  openGraph: {
    title: "The Motley Otters",
    description:
      "Joyful enrichment programs for toddlers and young children in Chandivali, Mumbai. Creativity, curiosity and movement, every week.",
    url: "https://themotleyotters.com",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Children at Motley Otters learning and exploring",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Motley Otters",
    description:
      "Joyful enrichment programs for toddlers and young children in Chandivali, Mumbai. Creativity, curiosity and movement, every week.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${baloo2.variable} ${nunito.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
