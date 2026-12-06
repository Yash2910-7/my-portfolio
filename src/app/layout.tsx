import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yash Kadam | Python Developer & AI/ML Developer",
  description: "Portfolio of Yash Kadam — Python developer building practical software and AI/ML applications.",
  openGraph: {
    title: "Yash Kadam | Python Developer",
    description: "Portfolio of Yash Kadam — Python developer building practical software and AI/ML applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Kadam | Python Developer",
    description: "Portfolio of Yash Kadam — Python developer building practical software and AI/ML applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
