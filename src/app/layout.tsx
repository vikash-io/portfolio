import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vikash — AI Developer | Full-Stack Developer | Software Engineer",
  description:
    "Personal developer portfolio of Vikash — Computer Science & Engineering student at KPRIET building intelligent systems, RAG architectures, full-stack platforms, and embedded hardware products.",
  keywords: [
    "Vikash",
    "AI Developer",
    "Full-Stack Developer",
    "Software Engineer",
    "RAG Systems",
    "FastAPI",
    "Next.js",
    "ESP32",
    "KPRIET",
    "Coimbatore",
  ],
  openGraph: {
    title: "Vikash — Building Intelligent Systems. Creating Real-World Technology.",
    description:
      "AI Developer, Full-Stack Developer, and Computer Science Engineer building applied AI, full-stack platforms, and embedded systems.",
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
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#05070d] text-[#eef2ff] selection:bg-cyan-400/25 selection:text-cyan-200">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
