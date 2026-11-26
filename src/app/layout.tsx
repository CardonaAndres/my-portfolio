import type { ReactNode } from "react";
import type { Metadata } from "next";
import "@/core/assets/css/globals.css";
import { ThemeScript } from "@/core/components/theme/ThemeScript";
import { ThemeProvider } from "@/core/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "Andrés Cardona | Full Stack Software Engineer",
  description:
    "Ingeniero de Software Full Stack especializado en Backend, Cloud/DevOps e integración de Inteligencia Artificial.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-primary/20"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
