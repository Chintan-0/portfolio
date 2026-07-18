import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const script = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chintan — Digital Universe",
  description:
    "Step into Chintan's digital universe — a living portfolio where code, story, and imagination collide. Explore projects, uncover secrets, and meet the mind behind the work.",
  keywords: [
    "Chintan",
    "portfolio",
    "software developer",
    "AI builder",
    "creative developer",
    "interactive portfolio",
  ],
  openGraph: {
    title: "Chintan — Digital Universe",
    description:
      "A living portfolio where code, story, and imagination collide.",
    type: "website",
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
      className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject
          attributes into <body> before hydration; children still validate */}
      <body className="min-h-full grain" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
