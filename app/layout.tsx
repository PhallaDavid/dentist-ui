import type { Metadata } from "next";
import { Geist_Mono, Kantumruy_Pro } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/i18n-provider";

const kantumruyPro = Kantumruy_Pro({
  variable: "--font-kantumruy-pro",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dentist",
    template: "%s | Dentist",
  },
  description: "Dentist clinic management portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${kantumruyPro.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
