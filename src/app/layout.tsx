import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./_components/Footer/Footer";
import { Toaster } from "@/components/ui/sonner";
import MyProvider from "./_components/MyProvider/MyProvider";
import { getAllCategories } from "@/api/services/Categories";
import FreshCartNavbar from "./_components/Navbar/Navbar";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "E-commerce Application",
};

async function NavbarWithCategories() {
  const categories = await getAllCategories();
  return <FreshCartNavbar categories={categories ?? []} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MyProvider>
          <Suspense fallback={<FreshCartNavbar categories={[]} />}>
            <NavbarWithCategories />
          </Suspense>
          {children}
          <Toaster />
          <Footer />
        </MyProvider>
      </body>
    </html>
  );
}
