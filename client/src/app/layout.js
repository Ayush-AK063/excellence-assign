"use client";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100" suppressHydrationWarning>
        <Navbar />
        <Toaster position="top-right" />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
