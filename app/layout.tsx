import type { Metadata } from "next";

import "./globals.css";
import { lato } from "@/config";



export const metadata: Metadata = {
  title: "TechView App",
  description: "Aplicacion para prepararse las entrevistas técnicas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${lato.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
