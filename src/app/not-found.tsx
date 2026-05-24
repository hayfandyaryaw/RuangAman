"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MagnifyingGlass, ShieldCheck } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background soft radial gradient like Heidi Health */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5 pointer-events-none" />

      <div className="z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Large 404 Display (Surella Style: Giant Typography) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8"
        >
          <h1 className="text-[12rem] md:text-[18rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-primary/20 to-primary/5 select-none">
            404
          </h1>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-card border border-border shadow-xl flex items-center justify-center rotate-12 -mt-12 backdrop-blur-sm">
              <MagnifyingGlass className="w-12 h-12 md:w-16 md:h-16 text-primary" weight="duotone" />
            </div>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" weight="fill" />
            Rute Tidak Ditemukan
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            Anda sepertinya salah jalan.
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-medium">
            Halaman medis atau rujukan yang Anda cari telah dipindahkan, dihapus, atau mungkin tidak pernah ada. Mari kembali ke tempat yang aman.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 bg-primary text-primary-foreground shadow-sm hover:-translate-y-1 transition-transform gap-2 font-semibold">
                <ArrowLeft className="w-5 h-5" /> Kembali ke Beranda
              </Button>
            </Link>
            <Link href="/report">
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 bg-card border-border hover:bg-secondary text-foreground gap-2 font-semibold shadow-sm">
                Lapor Insiden
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] w-32 h-32 bg-primary/5 rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-[10%] w-40 h-40 bg-blue-500/5 rounded-full blur-3xl"
      />
    </div>
  );
}
