import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PFLearn",
  description: "Structured aviation learning and educational resources.",
  icons: {
    icon: "favicon.svg",
  },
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