import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hammad Nadeem | Full-Stack Developer & UI/UX Enthusiast",
  description:
    "Portfolio of Hammad Nadeem — a passionate full-stack developer crafting beautiful, performant web experiences with modern technologies.",
  icons: {
    icon: "/assets/logo.svg",
  },
  keywords: [
    "Hammad Nadeem",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Portfolio",
    "UI/UX",
    "Web Developer",
  ],
  authors: [{ name: "Hammad Nadeem" }],
  openGraph: {
    title: "Hammad Nadeem | Full-Stack Developer",
    description:
      "Crafting beautiful, performant web experiences with modern technologies.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
