import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Who's That Turtle? — Reunion Turtles",
  description: "Guess 84 identified green and hawksbill turtles from their photographic profiles, then reveal their names.",
  icons: { icon: "/turtles/Green/Taho/2023/Taho_2023_L.webp" },
  openGraph: {
    title: "Who's That Turtle? — Reunion Turtles",
    description: "Study the profile, make your guess, and reveal the turtle's name.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Reunion Turtles photographic field archive" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Who's That Turtle? — Reunion Turtles",
    description: "Study the profile, make your guess, and reveal the turtle's name.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
