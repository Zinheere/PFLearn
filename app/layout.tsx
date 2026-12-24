import { Quicksand } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PFLearn",
  description: "Learn PFATC and fly like a pro, become a better pilot and be prepared to take to the skies in PFATC",
  icons: {
    icon: "icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#7dbae1"
}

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