import type { Metadata } from "next";
import "./globals.css";
import content from "../content.json";

export const metadata: Metadata = {
  title: `${content.name} — обо мне`,
  description: content.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
