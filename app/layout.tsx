import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Events App - Тестовое задание",
  description: "Приложение для просмотра событий",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
