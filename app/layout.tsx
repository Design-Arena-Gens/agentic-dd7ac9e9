import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProNetwork - Professional Networking Platform",
  description: "Connect, collaborate, and grow your professional network",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
