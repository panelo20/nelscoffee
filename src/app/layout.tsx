import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nels Coffee | Premium Coffee Experience",
  description:
    "Nikmati kopi pilihan terbaik dengan biji berkualitas, suasana nyaman, dan pelayanan yang membuat setiap kunjungan terasa istimewa. Every Cup Tells a Story.",
  keywords: [
    "coffee shop",
    "premium coffee",
    "nels coffee",
    "specialty coffee",
    "arabica",
    "cafe",
  ],
  authors: [{ name: "Nels Coffee" }],
  openGraph: {
    title: "Nels Coffee | Premium Coffee Experience",
    description:
      "Nikmati kopi pilihan terbaik dengan biji berkualitas, suasana nyaman, dan pelayanan yang membuat setiap kunjungan terasa istimewa.",
    type: "website",
    locale: "id_ID",
    siteName: "Nels Coffee",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nels Coffee | Premium Coffee Experience",
    description:
      "Nikmati kopi pilihan terbaik dengan biji berkualitas, suasana nyaman, dan pelayanan yang membuat setiap kunjungan terasa istimewa.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
