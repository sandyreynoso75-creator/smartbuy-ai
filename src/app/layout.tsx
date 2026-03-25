import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Bell, Search, Zap } from "lucide-react";
import Link from "next/link";
import "./globals.css";
import { ShoppingAssistant } from "@/components/ai/ShoppingAssistant";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmartBuy AI | Biolab & Longevidad",
  description: "Herramientas de biohacking analizadas por inteligencia artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} dark h-full antialiased`}>
      <body className="font-sans min-h-full flex flex-col relative overflow-x-hidden bg-[#050505] text-[#fafafa]">
        {/* Gradientes Sutiles de Fondo */}
        <div className="fixed top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-900/15 blur-[120px] pointer-events-none" />
        <div className="fixed bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-violet-900/10 blur-[120px] pointer-events-none" />
        <div className="fixed top-[40%] left-[50%] h-[400px] w-[400px] rounded-full bg-cyan-900/5 blur-[100px] pointer-events-none" />
        
        {/* Main Header */}
        <header className="sticky top-0 z-40 w-full bg-[#050505]/70 backdrop-blur-xl border-b border-white/5">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-[0_0_15px_rgba(99,102,241,0.3)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-shadow">
                <Zap className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">SmartBuy</span>
            </Link>
            <div className="flex items-center space-x-5">
              <button className="text-neutral-500 hover:text-white transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-neutral-500 hover:text-white transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]"></span>
              </button>
            </div>
          </div>
        </header>

        <div className="relative z-10 flex-1">{children}</div>
        <ShoppingAssistant />
      </body>
    </html>
  );
}
