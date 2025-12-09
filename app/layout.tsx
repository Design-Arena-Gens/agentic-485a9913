import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading"
});
const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Adcraze | Performance-Driven Digital Advertising Agency",
  description:
    "Adcraze is the performance-driven advertising partner for SMBs and eCommerce brands. Stop wasting spend and start scaling with accountable growth."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="bg-navy text-white font-body">
        {children}
      </body>
    </html>
  );
}
