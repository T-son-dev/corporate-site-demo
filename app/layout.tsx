import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Constructora Apex | Infraestructura & Construcción",
  description: "Empresa líder en construcción e infraestructura con más de 40 años de experiencia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
