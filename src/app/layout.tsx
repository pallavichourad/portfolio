import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pallavi C — Software Engineer",
  description:
    "Portfolio of Pallavi C, Software Engineer specializing in full-stack web development, machine learning, and scalable application development.",
  keywords:
    "Software Engineer, Full-Stack Developer, Java, Python, Web Development, Machine Learning, React",
  openGraph: {
    title: "Pallavi C — Software Engineer",
    description:
      "Full-stack developer & ML enthusiast. View projects in web development and machine learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className="min-h-full bg-[#0a0a0a] text-[#f8fafc] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
