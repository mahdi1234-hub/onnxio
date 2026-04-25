import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ONNX.io — AI Marketing Image Agent",
  description:
    "Generate high-quality SEO marketing images with an AI agent powered by Cerebras Llama 3.1 and Stable Diffusion ONNX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F2EFEA] text-[#2C2824] antialiased">
        {children}
      </body>
    </html>
  );
}
