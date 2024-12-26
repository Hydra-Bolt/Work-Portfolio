import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
const newsreader = Newsreader({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Muneeb Ahmed",
  description: "Lets make it happen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${newsreader.className} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
