import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PersonJsonLd from "@/components/PersonJsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harshmhatre.vercel.app"),
  title: "Harsh Mhatre — Full-Stack Developer",
  description:
    "Full-Stack Developer & final-year Computer Engineering student building web applications with React, Next.js, Node.js, Express, and MongoDB.",
  keywords: [
    "Harsh Mhatre",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "MongoDB",
    "Software Engineering Internship",
  ],
  openGraph: {
    title: "Harsh Mhatre — Full-Stack Developer",
    description:
      "Full-Stack Developer & final-year Computer Engineering student. Projects: TripMate, Ecom-MERN, Supportify, and Linkzaar.",
    url: "https://harshmhatre.vercel.app",
    siteName: "Harsh Mhatre Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Mhatre — Full-Stack Developer",
    description:
      "Full-Stack Developer & final-year Computer Engineering student building with React, Next.js, Node.js, and MongoDB.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="font-sans text-zinc-100 antialiased">
        <PersonJsonLd />
        {children}
      </body>
    </html>
  );
}