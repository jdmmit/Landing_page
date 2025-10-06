
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "sonner";
import { VisitorTrackerClient } from "@/components/visitor-tracker-client";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Juan David Murillo Mejía - Desarrollador & Ingeniero",
  description: "Portafolio profesional de Juan David Murillo Mejía - Desarrollador e ingeniero especializado en soluciones digitales innovadoras",
  keywords: "desarrollador, ingeniero, software, telecomunicaciones, portafolio",
  authors: [{ name: "Juan David Murillo Mejía" }],
  openGraph: {
    title: "Juan David Murillo Mejía - Desarrollador & Ingeniero",
    description: "Portafolio profesional de Juan David Murillo Mejía",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <VisitorTrackerClient />
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
