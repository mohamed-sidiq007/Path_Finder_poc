import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import NextTopLoader from "nextjs-toploader";
import ReduxProvider from "@/store/redux-provider";


const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pathfinder - College Counseling Platform",
  description: "Connect with expert educators for college admissions guidance",
  icons: {
    icon: "/pathfinder.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        <NextTopLoader />
        {/* <Layout> */}
        {/* <AuthProvider> */}
          <ReduxProvider>
              {children}
            </ReduxProvider>
        {/* </AuthProvider> */}
        <Toaster />
        {/* </Layout> */}
        <Analytics />
      </body>
    </html>
  );
}
