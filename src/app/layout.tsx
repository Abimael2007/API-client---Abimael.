import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Produtos | API Client",
  description: "Gerencie produtos consumindo a API MockAPI."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
