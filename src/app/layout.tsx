import { geistMono, geistSans, mortendFont, satoshiFont } from "@/config/fonts";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Site em Construção",
  description: "Site em construção. Em breve!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${mortendFont.variable} ${satoshiFont.variable} antialiased w-full h-full`}
      >
        {children}
      </body>
    </html>
  );
}
