import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-inter", // keeping variable name to avoid editing css
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-outfit", // keeping variable name to avoid editing css again if possible, wait... I should rename it.
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sadeeq S Ibraheem | Full Stack Developer",
  description: "Personal portfolio of Sadeeq S Ibraheem, a remote Full Stack Developer specializing in real-world problem-solving, React, Node.js, and scaling web apps.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans tracking-wide">{children}</body>
    </html>
  );
}
