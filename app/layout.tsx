import type { Metadata, Viewport } from "next";
import "./globals.css";

const fonts = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  title: { default: "Clickora", template: "%s · Clickora" },
  description: "Clickora is conversion intelligence: a conversion counts only when it matches a click.",
};

export const viewport: Viewport = { themeColor: "#eef6f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={fonts} rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
