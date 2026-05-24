"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  ChatCircleText,
  ShieldWarning,
  HandHeart,
  BookOpenText,
  Lock,
  Eye,
} from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";

/* ─── Section Header Component (dotconnect style) ─── */
function SectionHeader({
  label,
  number,
  href,
}: {
  label: string;
  number: string;
  href?: string;
}) {
  return (
    <div className="flex items-center justify-between py-6 border-b border-border mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        {href ? (
          <Link
            href={href}
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowUpRight className="w-4 h-4 text-primary-foreground" weight="bold" />
            </div>
            <span className="caption-style text-muted-foreground group-hover:text-foreground transition-colors">
              {label}
            </span>
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="caption-style text-muted-foreground">{label}</span>
          </div>
        )}
      </div>
      <span className="caption-style text-muted-foreground">
        <span className="text-primary">(</span>
        {number}
        <span className="text-primary">)</span>
      </span>
    </div>
  );
}

/* ─── Data ─── */
const services = [
  {
    icon: ShieldWarning,
    title: "Pelaporan Aman",
    description:
      "Laporkan kasus cyberbullying yang kamu alami secara anonim. Identitasmu akan dijaga kerahasiaannya.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: ChatCircleText,
    title: "Informasi Bantuan",
    description:
      "Temukan informasi layanan konseling dan lembaga perlindungan yang dapat membantumu.",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: BookOpenText,
    title: "Edukasi Digital",
    description:
      "Pelajari tentang cyberbullying, jenis-jenisnya, dampaknya, dan cara menghadapinya melalui artikel edukatif.",
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  },
];

const capabilities = [
  { icon: Lock, label: "Privasi Terjaga" },
  { icon: ShieldCheck, label: "Pelaporan Anonim" },
  { icon: Eye, label: "Transparansi" },
  { icon: HandHeart, label: "Tanpa Penghakiman" },
];

/* ─── Main Page ─── */
export default function LandingPage() {
  return (
    <PageTransition>
      {/* ═══ HERO SECTION ═══ */}
      <section className="min-h-[100vh] flex flex-col justify-center relative pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="max-w-6xl">
            <h1 className="text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[1.05] tracking-[-0.03em] mb-8 md:mb-12">
              <span className="block animate-blur-in">
                Lawan cyberbullying
              </span>
              <span className="block animate-blur-in-delay-1">
                mulai dari{" "}
              </span>
              <span className="block animate-blur-in-delay-2">
                <span className="text-primary">sini.</span>
              </span>
            </h1>
            <div className="animate-blur-in-delay-3 max-w-2xl">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                RuangAman adalah platform pelaporan dan edukasi cyberbullying yang membantu korban untuk melaporkan, belajar, dan mendapatkan informasi bantuan.
              </p>
            </div>
            <div className="animate-blur-in-delay-4">
              <Link href="/report">
                <Button className="group rounded-full h-12 px-8 bg-primary text-primary-foreground text-base font-semibold shadow-none hover:shadow-lg transition-all duration-300 gap-3">
                  Lapor Sekarang
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ HERO VISUAL ═══ */}
      <section className="pb-24 md:pb-32">
        <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[16/7] rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-secondary"
          >
            {/* Chat Mockup inside visual */}
            <div className="absolute inset-0 flex items-center justify-center p-8 md:p-16">
              <div className="w-full max-w-3xl space-y-5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-primary" weight="fill" />
                  </div>
                  <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl rounded-tl-sm px-5 py-4 text-foreground max-w-[75%] text-sm md:text-base shadow-sm">
                    Halo, terima kasih sudah menghubungi RuangAman. Ceritakan apa yang sedang kamu alami.
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="flex items-start gap-3 justify-end"
                >
                  <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-5 py-4 max-w-[75%] text-sm md:text-base">
                    Saya mengalami perundungan di media sosial dan tidak tahu harus melapor ke mana.
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-primary" weight="fill" />
                  </div>
                  <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl rounded-tl-sm px-5 py-4 text-foreground max-w-[75%] text-sm md:text-base shadow-sm">
                    Kamu sudah melakukan langkah yang benar. Kamu bisa membuat laporan secara anonim melalui formulir kami.
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ LAYANAN / OFFER ═══ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <SectionHeader label="layanan" number="01" href="/support" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={index === 0 ? "/report" : index === 1 ? "/support" : "/education"}>
                  <div className="group bg-card border border-border rounded-[1.5rem] p-8 md:p-10 h-full flex flex-col cursor-pointer hover:border-primary/30 transition-all duration-500">
                    <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                      <service.icon className="w-7 h-7" weight="duotone" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed flex-1 mb-8">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Selengkapnya <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA under services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center mt-20 md:mt-28"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Butuh bantuan?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              Lihat informasi layanan dan lembaga yang bisa membantumu.
            </p>
            <Link href="/support">
              <Button className="group rounded-full h-12 px-8 bg-primary text-primary-foreground text-base font-semibold shadow-none hover:shadow-lg transition-all duration-300 gap-3">
                Lihat Layanan
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══ KEUNGGULAN ═══ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <SectionHeader label="keunggulan" number="02" href="/about" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left - Sticky text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-32"
            >
              <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-8">
                Platform yang aman, mudah digunakan, dan menjaga privasi penggunanya.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                Dibangun dengan fokus pada kenyamanan dan keamanan pengguna dalam melaporkan kasus cyberbullying.
              </p>
              <Link href="/about">
                <Button className="group rounded-full h-12 px-8 bg-primary text-primary-foreground text-base font-semibold shadow-none hover:shadow-lg transition-all duration-300 gap-3">
                  Tentang Kami
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>

            {/* Right - Capabilities grid */}
            <div className="grid grid-cols-2 gap-4">
              {capabilities.map((cap, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-card border border-border rounded-[1.5rem] p-8 flex flex-col items-center justify-center text-center aspect-square group hover:border-primary/30 transition-all duration-500"
                >
                  <cap.icon
                    className="w-10 h-10 text-primary mb-5 group-hover:scale-110 transition-transform duration-500"
                    weight="duotone"
                  />
                  <span className="text-base font-bold text-foreground">
                    {cap.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-foreground rounded-[2rem] p-12 md:p-20 overflow-hidden"
          >
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-[80px]" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-[1.1] tracking-tight mb-6">
                  Laporkan Cyberbullying Sekarang
                </h2>
                <p className="text-lg text-background/60 leading-relaxed">
                  Jika kamu atau seseorang yang kamu kenal mengalami cyberbullying, jangan ragu untuk melapor. Identitasmu akan dijaga kerahasiaannya.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link href="/report">
                  <Button
                    size="lg"
                    className="rounded-full h-14 px-10 text-base bg-primary text-primary-foreground font-semibold shadow-none hover:shadow-lg transition-all duration-300 gap-3"
                  >
                    Lapor Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full h-14 px-10 text-base border-background/20 text-background hover:bg-background/10 font-semibold"
                  >
                    Tentang Kami
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
