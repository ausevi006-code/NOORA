import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOORA — Твой ежедневный помощник",
  description: "Спокойное пространство для дня, учёбы и важных дел",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#FBF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}
