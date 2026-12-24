import { Quicksand } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "PFLearn",
  description: "Structured aviation learning and educational resources.",
  icons: {
    icon: "icon.svg",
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