import "./globals.css";
import ThemeProviderWrapper from "../components/ThemeProviderWrapper";

import type { Metadata } from "next";
import AppearanceProvider from "../components/AppearanceProvider";
import { DEFAULT_APPEARANCE, portalPath } from "../components/appearance";

export const metadata: Metadata = {
  icons: { icon: { url: portalPath(DEFAULT_APPEARANCE), type: "image/svg+xml", sizes: "any" } },
  title: "Portafolio Abdiel Bernal",
  description: "Portafolio profesional de desarrollo Full Stack, backend, cloud y seguridad aplicada.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProviderWrapper>
          <AppearanceProvider>{children}</AppearanceProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
