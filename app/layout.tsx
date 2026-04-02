import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Éducation Bienveillante Sans Laisser-Aller | Formation en ligne",
  description: "Comment poser des limites avec amour — sans crier, sans punir, et sans perdre le contrôle. Basé sur 30 ans d'expérience en CPE.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
