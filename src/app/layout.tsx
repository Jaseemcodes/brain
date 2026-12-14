import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Brain On Rent | Financial, Legal & Liaisoning Advisors",
    template: "%s | Brain On Rent",
  },
  description:
    "Brain On Rent brings financial advisory, legal and corporate guidance and corporate liaisoning under one roof for growing businesses.",
  icons: { icon: "/brand/emblem.png" },
};

export const viewport: Viewport = {
  themeColor: "#03060c",
};

// Marks the intro as already seen for this tab so it never flashes twice.
const introScript = `try{if(sessionStorage.getItem('bor-intro')==='1'){document.documentElement.dataset.intro='seen'}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans" suppressHydrationWarning>
        <Intro />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
