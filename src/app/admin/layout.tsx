"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, ChartBar, Users, FileText, Gear, SignOut, List, X } from "@phosphor-icons/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const sidebarNavItems = [
  {
    title: "Analisis Klinis",
    href: "/admin",
    icon: ChartBar,
  },
  {
    title: "Manajemen Insiden",
    href: "/admin/reports",
    icon: FileText,
  },
  {
    title: "Data Pasien",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Pengaturan Sistem",
    href: "/admin/settings",
    icon: Gear,
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card">
        <Link href="/" className="flex items-center space-x-2">
          <ShieldCheck className="h-8 w-8 text-primary" weight="fill" />
          <span className="font-bold text-xl tracking-tight text-foreground">Admin Medis</span>
        </Link>
        <button className="text-foreground" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X className="h-7 w-7" /> : <List className="h-7 w-7" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "w-full md:w-72 border-r border-border bg-card flex flex-col transition-all duration-300 md:sticky md:top-0 md:h-screen md:flex-shrink-0 z-40 absolute md:relative",
        isMobileOpen ? "block" : "hidden md:flex"
      )}>
        <div className="hidden md:flex h-24 items-center px-8 border-b border-border">
          <Link href="/" className="flex items-center space-x-2">
            <ShieldCheck className="h-8 w-8 text-primary" weight="fill" />
            <span className="font-bold text-xl text-foreground tracking-tight">Panel Medis</span>
          </Link>
        </div>
        
        <div className="p-6 flex-1">
          <p className="px-4 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Navigasi Utama</p>
          <nav className="space-y-2">
            {sidebarNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "flex items-center space-x-4 px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-300",
                  pathname === item.href 
                    ? "bg-primary/10 text-primary" 
                    : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-6 h-6", pathname === item.href ? "weight-fill" : "weight-regular")} />
                <span>{item.title}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-border bg-secondary/20">
          <div className="flex items-center gap-4 mb-6 px-2">
            <Avatar className="h-12 w-12 border border-border">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary/20 text-primary font-bold text-sm">SA</AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="text-base font-bold text-foreground truncate">Dr. Sistem Admin</p>
              <p className="text-sm text-muted-foreground truncate font-medium">admin@klinik.org</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-red-600 hover:bg-red-50 rounded-xl h-12 text-base font-semibold">
            <SignOut className="w-5 h-5" />
            <span>Keluar Sistem</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto flex flex-col relative bg-[#F9F9FA]">
        {/* Top bar for desktop */}
        <header className="hidden md:flex h-24 items-center justify-between px-12 border-b border-border bg-card sticky top-0 z-30">
          <div className="flex items-center text-base text-muted-foreground font-medium">
            <span className="font-bold text-foreground mr-2">Dasbor Admin</span> / <span className="ml-2 capitalize">{pathname.split('/').pop() || 'Analisis Klinis'}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button className="hidden sm:flex rounded-full h-12 px-8 bg-card border border-border hover:bg-secondary text-foreground font-semibold shadow-sm">
                Lihat Portal Pasien
              </Button>
            </Link>
          </div>
        </header>
        
        <div className="p-6 md:p-12 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
