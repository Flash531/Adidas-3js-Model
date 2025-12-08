import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";

const mulish=Mulish({
  subsets: ["cyrillic"],
});


export const metadata: Metadata = {
  title: "Veer | 3D Artist • Product Modeling • Hard-Surface • Realistic Renders",
  description: "Discover the 3D modeling work of Veer — specializing in hard-surface models, product design, props, and photoreal renders for games and visualization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${mulish.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
