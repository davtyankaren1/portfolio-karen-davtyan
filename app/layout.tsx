import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import I18nProvider from "@/components/i18n-provider";
import LanguageSelector from "@/components/language-selector";
import ThemeProvider from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Карен Давтян - Front-end разработчик",
  description:
    "Портфолио Карена Давтяна - Front-end разработчик с опытом более 5 лет"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body className={GeistSans.className}>
        <I18nProvider>
          <LanguageSelector />
          <ThemeProvider
            attribute='class'
            defaultTheme='light'
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
