import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const grotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chronometric Mechatronics Engineer | Portfolio",
  description:
    "Cinematic portfolio of a chronometric mechatronics engineer specializing in ultra‑low drift timing systems, micro‑mechatronics, and precision control.",
  metadataBase: new URL("https://chronometric-portfolio.example"), // replace with real domain
  openGraph: {
    title: "Chronometric Mechatronics Engineer | Portfolio",
    description:
      "Flagship chronometric systems, research proof, and publications in a cinematic dark luxury interface.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chronometric Mechatronics Engineer | Portfolio",
    description:
      "Flagship chronometric systems, research proof, and publications in a cinematic dark luxury interface.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${grotesk.variable} antialiased bg-charcoal text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
