import type { Metadata, Viewport } from "next";
import { inter, cormorant, jetbrains } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "EXPEDIENTE 666 · La Conspiración del Backmasking",
  description:
    "Investigación sobre los mensajes ocultos en la música moderna, desde Crowley hasta hoy.",
  openGraph: {
    title: "EXPEDIENTE 666",
    description: "Lo que estás a punto de escuchar cambiará cómo oyes tu música.",
    type: "website",
  },
  robots: { index: true, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg text-ink font-sans antialiased overflow-hidden h-screen">
        {children}
      </body>
    </html>
  );
}