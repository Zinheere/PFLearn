import { Quicksand } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PFLearn",
  description: "Learn PFATC and fly like a pro, PFATC tutorial and training for pilots.",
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