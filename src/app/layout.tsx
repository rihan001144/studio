import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/components/auth-provider";
import { DesktopSidebar } from "@/components/desktop-sidebar";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { AppProvider } from "@/context/app-context";

const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fontSpaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Swap Connect",
  description: "A platform to swap skills and services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontInter.variable,
          fontSpaceGrotesk.variable
        )}
      >
        <AppProvider>
          <AuthProvider>
            <div className="min-h-screen w-full">
              <DesktopSidebar />
              <main className="lg:pl-64">{children}</main>
              <MobileBottomNav />
            </div>
          </AuthProvider>
        </AppProvider>
        <Toaster />
      </body>
    </html>
  );
}
