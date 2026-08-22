import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://ihaveatail.com"),
  
  title: {
    default: "I have a Tail",
    template: "%s | I have a Tail",
  },
  description: "Tail 的個人網站，分享開發、研究與生活思考。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="flex min-h-screen flex-col bg-page text-ink antialiased">
        <Header /> 
        {children} 
        <Footer />
      </body>
    </html>
  );
}
