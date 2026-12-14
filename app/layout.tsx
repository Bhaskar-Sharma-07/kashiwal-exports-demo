import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Kashiwal Brass & Home Decor Exports | Moradabad B2B Manufacturer & Exporter",
  description:
    "ISO-certified Moradabad manufacturer & global B2B exporter of handcrafted brass lighting, lanterns, planters, vases, tableware, wall art, and architectural hardware.",
  keywords: [
    "Moradabad brass exporter",
    "B2B brass home decor",
    "handcrafted brass lighting wholesale",
    "OEM brass planters India",
    "Kashiwal Brass Exports",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F1E7] text-[#171412]">
        {children}
      </body>
    </html>
  );
}
