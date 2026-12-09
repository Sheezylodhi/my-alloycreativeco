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

export const metadata = {
  metadataBase: new URL("https://alloycreative.co"),
  title: {
    default: "Alloy Creative Co. | Creative Production & Digital Solutions",
    template: "%s | Alloy Creative Co.",
  },
  description:
    "Alloy Creative Co. brings creative production, apparel services, web development and digital solutions together to help businesses grow.",
  openGraph: {
    title: "Alloy Creative Co. | Creative Production & Digital Solutions",
    description:
      "Creative production, apparel services and digital solutions for ambitious businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="industrial" className={`${geistSans.variable} ${geistMono.variable}`} >
      <body>{children}</body>
    </html>
  );
}