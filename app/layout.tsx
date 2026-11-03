import type { Metadata, Viewport } from "next";
import Script from "next/script";

import "./globals.css";
import { AuthProvider } from "@/features/auth/AuthContext";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  title: "EvokeFlow CRM",
  description: "From first inquiry to final payment. Your private EvokeFlow workspace.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "EvokeFlow",
  },
  robots: { index: false, follow: false },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102722",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>

        <Script id="register-service-worker" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {});
            }
          `}
        </Script>
      </body>
    </html>
  );
}
