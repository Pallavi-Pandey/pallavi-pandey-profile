import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";
import Spotlight from "@/components/Spotlight";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Pallavi Pandey | Software Engineer & Data Scientist";
const description =
  "Portfolio of Pallavi Pandey, a Full Stack Engineer and IIT Madras Data Science graduate building with FastAPI, LLMs, RAG, and data systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pallavipandey.vercel.app"),
  title,
  description,
  authors: [{ name: "Pallavi Pandey" }],
  keywords: ["Pallavi Pandey", "Full Stack Engineer", "Data Scientist", "FastAPI", "LLMs", "RAG", "Generative AI", "IIT Madras"],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Pallavi Pandey",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@pallavipp_023",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-white/20 selection:text-white`}
      >
        <MotionProvider>
          <ScrollProgress />
          <Background />
          <Spotlight />
          <Navbar />
          <main className="relative z-10">
            {children}
          </main>
        </MotionProvider>
      </body>
    </html>
  );
}
