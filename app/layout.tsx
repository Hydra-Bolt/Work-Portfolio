import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const newsreader = Newsreader({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muneeb Ahmed - AI Engineer",
  description: "AI Engineer specializing in intelligent automation and scalable solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${newsreader.className} antialiased bg-background text-foreground`}>
        <ThemeProvider defaultTheme="system">
          <CustomCursor />
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
