"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X, ShieldCheck, ArrowRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang" },
  { href: "/education", label: "Edukasi" },
  { href: "/support", label: "Dukungan" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-4 left-0 right-0 z-50 transition-all duration-500 mx-auto px-4 md:px-0",
          isScrolled ? "max-w-5xl" : "max-w-6xl"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between h-14 px-5 transition-all duration-500",
            "backdrop-blur-xl border",
            isScrolled
              ? "bg-background/80 rounded-full border-border/60 shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
              : "bg-background/60 rounded-2xl border-transparent"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group z-50 shrink-0">
            <ShieldCheck
              className="w-6 h-6 text-primary transition-transform group-hover:-rotate-12"
              weight="fill"
            />
            <span className="font-bold text-base tracking-tight text-foreground">
              RuangAman
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-0.5 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-1.5 text-[13px] font-medium transition-all rounded-full",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            <ThemeToggle />
            <Link href="/login">
              <Button
                variant="ghost"
                className="rounded-full text-[13px] font-medium hover:text-primary hover:bg-primary/5 h-9 px-4"
              >
                Masuk
              </Button>
            </Link>
            <Link href="/report">
              <Button className="rounded-full bg-primary text-primary-foreground text-[13px] font-medium h-9 px-5 shadow-none hover:shadow-md transition-all duration-300 gap-1.5">
                Lapor
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-1.5">
            <ThemeToggle />
            <button
              className="z-50 text-foreground p-2 rounded-full hover:bg-secondary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <List className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-4 top-[72px] bg-card border border-border rounded-2xl shadow-xl z-40 flex flex-col p-5 md:hidden transition-all duration-300 origin-top",
          mobileMenuOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-1 mb-5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-base font-medium rounded-xl transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-secondary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-col gap-2 pt-4 border-t border-border">
          <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
            <Button
              variant="outline"
              className="w-full rounded-xl py-5 text-sm font-medium border-border"
            >
              Masuk
            </Button>
          </Link>
          <Link href="/report" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full rounded-xl py-5 text-sm font-medium bg-primary text-primary-foreground shadow-none">
              Lapor Sekarang
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
