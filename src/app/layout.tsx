import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TawkToWidget } from "@/components/TawkToWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BipSMS — Every Customer Conversation, on Every Channel",
    template: "%s | BipSMS",
  },
  description:
    "BipSMS is an omnichannel messaging platform: connect with customers on SMS, RCS, WABA, WhatsApp, Telegram, Facebook, Instagram, Threads, X.com, TikTok, Google Business, Email, and Website Widget.",
  metadataBase: new URL("https://bipsms.com"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "BipSMS",
    "omnichannel messaging",
    "SMS gateway",
    "Android SMS gateway",
    "WhatsApp Business API",
    "WABA",
    "shared inbox",
    "SMS API",
    "MCP server",
  ],
  openGraph: {
    type: "website",
    url: "https://bipsms.com",
    siteName: "BipSMS",
    title: "BipSMS — Every Customer Conversation, on Every Channel",
    description:
      "Connect with customers on SMS, RCS, WABA, WhatsApp, Telegram, Facebook, Instagram, and more from one shared inbox.",
    images: [{ url: "/logo.png", alt: "BipSMS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BipSMS — Every Customer Conversation, on Every Channel",
    description:
      "Omnichannel messaging platform for SMS, WABA, WhatsApp, Telegram, and team inbox automation.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground antialiased" suppressHydrationWarning>
        <AppProvider>
          <div className="mk-frame flex min-h-dvh flex-col overflow-x-clip bg-background text-foreground">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <TawkToWidget />
        </AppProvider>
      </body>
    </html>
  );
}
