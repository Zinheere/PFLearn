import { Quicksand } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PFLearn | PFATC Tutorial for Pilots",
  description: "Learn PFATC and fly like a pro, PFATC tutorial and training for pilots.",
};

export const viewport: Viewport = {
  themeColor: "#7dbae1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}