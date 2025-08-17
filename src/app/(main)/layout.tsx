import { DesktopSidebar } from "@/components/desktop-sidebar";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full">
      <DesktopSidebar />
      <main className="lg:pl-64">
        {children}
      </main>
      <MobileBottomNav />
    </div>
  );
}
