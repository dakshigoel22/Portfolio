import type { Metadata } from "next";
import { Sora, Source_Sans_3 } from "next/font/google";
import { ChatButton } from "@/components/ChatButton";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const head = Sora({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-head" });
const body = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: "Dakshi Goel", template: "%s | Dakshi Goel" },
  description: "AI engineer and researcher. I build AI systems people can rely on, from how they see to what they do.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <Effects />
        <Header />
        {children}
        <Footer />
        <ChatButton />
      </body>
    </html>
  );
}
