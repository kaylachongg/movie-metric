import type { Metadata, Viewport } from "next";
import { Geist, Montserrat } from "next/font/google";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: "800",
});

export const metadata: Metadata = {
  title: "Movie Metric",
  authors: [{ name: "Kayla Chong" }],
  description:
    "Scrolling endlessly for something to watch? Compare up to 5 films side by side by their IMDb, Rotten Tomatoes and Metacritic scores.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The script changes data-theme before React starts, hence the suppression.
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
