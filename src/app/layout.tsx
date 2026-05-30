import type { Metadata, Viewport } from "next";
import { AppProvider } from "@/context/AppProvider";
import { AuthProvider } from "@/context/AuthProvider";
import { ThemeProvider } from "@/context/ThemeProvider";
import { ProtectedGate } from "@/components/layout/ProtectedGate";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cozy World — Private Friends App",
  description: "Privacy-first cute social app for close friends, studying, chatting, and games.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#B794F6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>
            <AppProvider>
              <ProtectedGate>{children}</ProtectedGate>
            </AppProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
