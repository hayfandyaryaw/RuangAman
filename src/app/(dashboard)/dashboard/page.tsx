"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ShieldCheck, ClockClockwise, BookOpen, ArrowRight, WarningCircle, CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";

const recentReports = [
  { id: "RA-92847X", date: "12 Okt 2026", status: "Sedang Ditinjau", platform: "Instagram" },
  { id: "RA-83741Y", date: "28 Sep 2026", status: "Selesai", platform: "Grup WhatsApp" },
];

const savedArticles = [
  { title: "Mengamankan Akun Media Sosial Anda", readTime: "8 mnt baca" },
  { title: "Mengenali Tanda-Tanda Cyberbullying", readTime: "5 mnt baca" },
];

export default function DashboardOverview() {
  return (
    <PageTransition>
      <div className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground"
        >
          Selamat datang kembali, Fandy
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground"
        >
          Berikut adalah ringkasan klinis untuk aktivitas Anda.
        </motion.p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-[2rem] p-8 border border-border shadow-sm"
        >
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Kasus Aktif</h3>
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
              <ClockClockwise className="w-5 h-5 text-amber-600" weight="bold" />
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2 text-foreground">1</div>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">Sedang ditinjau oleh tim medis</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-[2rem] p-8 border border-border shadow-sm"
        >
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Kasus Selesai</h3>
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-600" weight="bold" />
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2 text-foreground">1</div>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">Berhasil ditangani dan ditutup</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-[2rem] p-8 border border-border shadow-sm"
        >
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Modul Tersimpan</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" weight="bold" />
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2 text-foreground">2</div>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">Bahan bacaan untuk edukasi lanjut</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Reports */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-[2rem] flex flex-col border border-border shadow-sm"
        >
          <div className="p-8 pb-6 border-b border-border flex items-center justify-between bg-card rounded-t-[2rem]">
            <div>
              <h2 className="text-2xl font-bold mb-1 text-foreground">Riwayat Laporan</h2>
              <p className="text-muted-foreground font-medium">Status klinis insiden Anda</p>
            </div>
            <Link href="/dashboard/reports">
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5 rounded-full font-semibold">
                Lihat Semua
              </Button>
            </Link>
          </div>
          <div className="p-8 flex-1 bg-card rounded-b-[2rem]">
            <div className="space-y-4">
              {recentReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      report.status === "Selesai" ? "bg-green-100 text-green-600" : "bg-amber-100 text-amber-600"
                    }`}>
                      {report.status === "Selesai" ? <CheckCircle className="w-6 h-6" weight="fill" /> : <WarningCircle className="w-6 h-6" weight="fill" />}
                    </div>
                    <div>
                      <p className="font-bold text-lg mb-1 text-foreground">{report.platform}</p>
                      <p className="text-sm text-muted-foreground font-medium">ID: {report.id} &bull; {report.date}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                    report.status === "Selesai" ? "border-green-200 text-green-700 bg-green-50" : "border-amber-200 text-amber-700 bg-amber-50"
                  }`}>
                    {report.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Saved Articles */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-card rounded-[2rem] border border-border shadow-sm"
          >
            <div className="p-8 pb-6 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-1 text-foreground">Modul Edukasi</h2>
                <p className="text-muted-foreground font-medium">Lanjutkan proses pemulihan Anda</p>
              </div>
              <Link href="/dashboard/saved">
                <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5 rounded-full font-semibold">
                  Lihat Semua
                </Button>
              </Link>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                {savedArticles.map((article, idx) => (
                  <div key={idx} className="group flex flex-col p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                      <p className="font-bold text-lg leading-tight text-foreground group-hover:text-primary transition-colors pr-4">{article.title}</p>
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium">{article.readTime}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Progress Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-card rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent shadow-sm"
          >
            <div className="p-8 pb-4">
              <h2 className="text-xl font-bold mb-6 text-foreground">Penguasaan Literasi Digital</h2>
              <div className="flex justify-between items-end mb-3">
                <p className="text-base font-semibold text-muted-foreground">Tingkat Dasar</p>
                <p className="text-2xl font-bold text-primary">30%</p>
              </div>
              <Progress value={30} className="h-3 bg-secondary [&>div]:bg-primary" />
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-medium">Selesaikan 2 modul lagi untuk mencapai tingkat Menengah.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
