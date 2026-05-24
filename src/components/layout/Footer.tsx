"use client";

import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "@phosphor-icons/react";

const footerLinks = {
  platform: [
    { href: "/", label: "Beranda" },
    { href: "/about", label: "Tentang" },
    { href: "/education", label: "Edukasi" },
    { href: "/support", label: "Dukungan" },
  ],
  tindakan: [
    { href: "/report", label: "Lapor Insiden", accent: true },
    { href: "/login", label: "Masuk" },
    { href: "/register", label: "Daftar" },
  ],
  legal: [
    { href: "/privacy", label: "Kebijakan Privasi" },
    { href: "/terms", label: "Ketentuan Layanan" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto bg-background">
      {/* Main footer content */}
      <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-6 group">
                <ShieldCheck className="w-7 h-7 text-primary group-hover:-rotate-12 transition-transform" weight="fill" />
                <span className="font-bold text-lg tracking-tight text-foreground">RuangAman</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
                Platform pelaporan dan edukasi cyberbullying.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h4 className="caption-style text-muted-foreground mb-5">platform</h4>
              <ul className="space-y-3">
                {footerLinks.platform.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tindakan */}
            <div>
              <h4 className="caption-style text-muted-foreground mb-5">tindakan</h4>
              <ul className="space-y-3">
                {footerLinks.tindakan.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-sm transition-colors flex items-center gap-1 ${
                        link.accent
                          ? "text-primary hover:text-primary/80 font-medium"
                          : "text-foreground/70 hover:text-foreground"
                      }`}
                    >
                      {link.label}
                      {link.accent && <ArrowUpRight className="w-3 h-3" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="caption-style text-muted-foreground mb-5">legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>


          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} RuangAman. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-xs text-muted-foreground">
            Dibuat untuk ruang digital yang lebih aman.
          </p>
        </div>
      </div>
    </footer>
  );
}
