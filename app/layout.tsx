import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jordi Roura Jiménez | Desenvolupador de programari ERP",
  description:
    "Desenvolupador de programari a Deister Software i estudiant d’Enginyeria Informàtica a la Universitat de Girona. Experiència amb Axional ERP, JavaScript i SQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ca">
      <body>{children}</body>
    </html>
  );
}
