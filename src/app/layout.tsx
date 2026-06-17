import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resume Sage | ATS Resume Analyzer by Bhamini Tiwari",
  description: "See your resume through the eyes of an ATS before recruiters do. Optimize keywords, skills, formatting, and impact score client-side.",
  authors: [{ name: "Bhamini Tiwari" }],
  keywords: ["Resume Analyzer", "ATS Optimizer", "Resume Score", "Internship Application Tools", "Bhamini Tiwari"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-ivory text-deep-charcoal selection:bg-soft-mint selection:text-deep-charcoal">
        {children}
      </body>
    </html>
  );
}
