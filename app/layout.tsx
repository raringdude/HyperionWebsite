import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hyperion Residential Group — Modern Property Management",
  description:
    "Hyperion Residential Group pairs a hands-on, dedicated team with smart, technology-driven operations — predictive maintenance, automated resident communication, and real-time owner reporting.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Hyperion Residential Group",
    description:
      "Modern residential property management. Property management, acquisitions, and consulting.",
    images: ["/brand/icon-512.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
