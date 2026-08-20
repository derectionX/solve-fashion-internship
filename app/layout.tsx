import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOLVÉ — Wear The Change",
  description:
    "SOLVÉ is a contemporary fashion label for a generation that refuses to stand still.",
  icons: {
    icon: "/solve.png",
  },
  openGraph: {
    title: "SOLVÉ — Wear The Change",
    description:
      "SOLVÉ is a contemporary fashion label for a generation that refuses to stand still.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}