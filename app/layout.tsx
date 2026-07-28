import type { Metadata, Viewport } from "next";
import { Archivo_Black, Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const body = Noto_Sans_SC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://get-board-game.sites.openai.com"),
  title: "GET BOARD GAME｜预约你的下一场桌游聚会",
  description:
    "为桌游爱好者而设的预约体验。选择日期、人数与游戏偏好，轻松联系店家留位开玩。",
  applicationName: "GET! BOARDGAME",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "GET BOARD GAME｜把朋友叫齐，开一局。",
    description: "选择日期、人数与游戏偏好，预约你的下一场桌游聚会。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/get-boardgame-reference.png",
        width: 656,
        height: 457,
        alt: "GET BOARD GAME 桌游聚会预约",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GET BOARD GAME｜把朋友叫齐，开一局。",
    description: "预约你的下一场桌游聚会。",
    images: ["/get-boardgame-reference.png"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "GET! BOARDGAME",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f04e30",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hans">
      <body className={`${display.variable} ${body.variable}`}>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}",
          }}
        />
      </body>
    </html>
  );
}
