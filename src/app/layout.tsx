import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "课堂计分板 - 在线小组竞赛积分工具",
  description:
    "免费在线课堂计分板，支持2-8组自定义、实时排名、庆祝特效。适用于课堂小组竞赛、班级积分管理、游戏计分。",
  keywords: [
    "课堂计分板",
    "小组竞赛积分",
    "课堂积分系统",
    "班级计分工具",
    "小组PK计分",
  ],
  metadataBase: new URL("https://score.toolboxlite.com"),
  openGraph: {
    title: "课堂计分板 - 在线小组竞赛积分工具",
    description:
      "免费在线课堂计分板，支持2-8组自定义、实时排名、庆祝特效。适用于课堂小组竞赛、班级积分管理、游戏计分。",
    url: "https://score.toolboxlite.com",
    siteName: "课堂计分板",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "课堂计分板 - 在线小组竞赛积分工具",
    description:
      "免费在线课堂计分板，支持2-8组自定义、实时排名、庆祝特效。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "课堂计分板",
    description:
      "免费在线课堂计分板，支持2-8组自定义、实时排名、庆祝特效。适用于课堂小组竞赛、班级积分管理、游戏计分。",
    url: "https://score.toolboxlite.com",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CNY",
    },
    inLanguage: "zh-CN",
  };

  return (
    <html lang="zh-CN" className={`${notoSansSC.variable} h-full antialiased`}>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5881105388002876"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
