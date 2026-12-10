import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ppMori = localFont({
  src: [
    { path: "./fonts/PPMori-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/PPMori-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-mori",
  display: "swap",
});

const berliana = localFont({
  src: "./fonts/Berliana-Lovely.otf",
  variable: "--font-berliana",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eve | Join the community",
  description:
    "Eve is building a topical menstrual cramp relief cream. Join the community for launch updates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ppMori.variable} ${berliana.variable}`}>
      <body>{children}</body>
    </html>
  );
}
