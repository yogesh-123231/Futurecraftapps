import { Anton, Inter } from "next/font/google";
import { Footer } from "@/components/layout";
import { defaultMetadata } from "@/lib/seo";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-inter", display: "swap" });

export const metadata = defaultMetadata;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="overflow-x-hidden font-sans antialiased">
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
