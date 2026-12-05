
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard | Product Catalog",
  description:
    "Explore the ShipYard collection of everyday products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
