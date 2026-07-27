import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Metabolico",
  description: "Diagnóstico y plan de alimentación personalizado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
