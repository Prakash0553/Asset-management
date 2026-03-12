import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Assest management app",
  description: "Assest management app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
          <Header/>
          <main className="mt-[64] px-4">
            {children}
          </main>
        
      </body>
    </html>
  );
}


// gallery willl be a public page anyone can access or visit
// dashboard page can be accesed by normal users who are authenticated
// admin page is accessible to user who is authenticated and has admin role
//  login page with google authentication