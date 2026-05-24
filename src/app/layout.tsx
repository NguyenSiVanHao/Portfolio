import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyen Si Van Hao | Frontend Developer",
  description: "Portfolio of Nguyen Si Van Hao — Frontend Developer specializing in ReactJS, React Native, TypeScript, and modern web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body>
        <div className="glow-bg" style={{ top: '-15%', left: '-10%', background: 'radial-gradient(circle, rgba(108, 63, 255, 0.15) 0%, rgba(0,0,0,0) 70%)' }}></div>
        <div className="glow-bg" style={{ bottom: '-15%', right: '-10%', background: 'radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, rgba(0,0,0,0) 70%)' }}></div>
        {children}
      </body>
    </html>
  );
}
