import { Quicksand } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PFLearn | PFATC Tutorial for Pilots & ATC Controllers",
  description: "Learn PFATC and fly like a pro, most up-to-date comprehensive PFATC tutorial for pilots and ATC controllers.",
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