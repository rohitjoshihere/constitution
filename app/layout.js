import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/components/ConstitutionBook.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "The Constitution of India - Interactive Edition",
  description: "Experience the Constitution of India with an interactive Turn.js book featuring advanced gesture navigation, swipe controls, and premium design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
