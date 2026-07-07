import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHS Console",
  description: "Management platform for Computing Honour Society chapters",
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
