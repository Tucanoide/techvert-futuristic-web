import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TECHVERT | Software & Data Solutions",
  description: "Futuristic software development company specializing in Web, Data, and High Performance Call Centers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="scanline">
        <div className="grid-background"></div>
        {children}
      </body>
    </html>
  );
}
