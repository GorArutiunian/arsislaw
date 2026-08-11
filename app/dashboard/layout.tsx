import type { Metadata } from "next";
import { Background } from "@/components/Background";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "ARSIS · Dashboard",
  description: "Your AI workforce, Second Brain and business data in one place.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Background />
      <Sidebar />
      <div className="relative min-h-screen lg:pl-64">
        <DashboardShell>{children}</DashboardShell>
      </div>
    </>
  );
}
