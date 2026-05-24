"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, FileText, WarningCircle, CheckCircle, ArrowUpRight, TrendUp, Funnel, MagnifyingGlass } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const recentReports = [
  { id: "RA-92847X", date: "12 Okt 2026", user: "Anonim", platform: "Instagram", status: "Ditinjau", priority: "Tinggi" },
  { id: "RA-92846W", date: "12 Okt 2026", user: "Budi Santoso", platform: "TikTok", status: "Baru", priority: "Sedang" },
  { id: "RA-92845V", date: "11 Okt 2026", user: "Anonim", platform: "Grup Sekolah", status: "Selesai", priority: "Tinggi" },
  { id: "RA-92844U", date: "10 Okt 2026", user: "Ayu Lestari", platform: "Twitter", status: "Eskalasi", priority: "Kritis" },
  { id: "RA-92843T", date: "10 Okt 2026", user: "Anonim", platform: "WhatsApp", status: "Selesai", priority: "Rendah" },
];

export default function AdminDashboard() {
  return (
    <PageTransition>
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground"
          >
            Ringkasan Klinis
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground font-medium"
          >
            Pantau aktivitas sistem, laporan kasus, dan statistik demografi pasien.
          </motion.p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="h-12 px-6 rounded-full bg-card border-border hover:bg-secondary text-foreground font-semibold shadow-sm">
            30 Hari Terakhir
          </Button>
          <Button className="h-12 px-6 rounded-full bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-transform font-semibold">
            Unduh Laporan Medis
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-[2rem] p-8 border border-border shadow-sm">
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Total Kasus</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" weight="fill" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2 text-foreground">10.245</div>
            <div className="flex items-center text-sm text-green-700 font-bold bg-green-100 w-fit px-3 py-1 rounded-full">
              <TrendUp className="w-4 h-4 mr-1.5" weight="bold" />
              <span>+12.5% dari bulan lalu</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-card rounded-[2rem] p-8 border border-border shadow-sm">
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Pasien Aktif</h3>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" weight="fill" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2 text-foreground">25.831</div>
            <div className="flex items-center text-sm text-green-700 font-bold bg-green-100 w-fit px-3 py-1 rounded-full">
              <TrendUp className="w-4 h-4 mr-1.5" weight="bold" />
              <span>+4.2% dari bulan lalu</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-card rounded-[2rem] p-8 border border-amber-200 bg-amber-50 shadow-sm">
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-amber-700">Triage: Menunggu</h3>
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
              <WarningCircle className="w-5 h-5 text-amber-600" weight="bold" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-700 mb-2">142</div>
            <p className="text-sm text-amber-600/80 font-medium">Membutuhkan perhatian segera</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-card rounded-[2rem] p-8 border border-border shadow-sm">
          <div className="flex flex-row items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-muted-foreground">Tingkat Pemulihan</h3>
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" weight="bold" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">94.2%</div>
            <p className="text-sm text-muted-foreground font-medium">Waktu rata-rata: 1.4 hari</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Reports Table */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }} className="bg-card rounded-[2rem] border border-border shadow-sm lg:col-span-2 flex flex-col overflow-hidden">
          <div className="p-8 pb-6 border-b border-border flex flex-row items-center justify-between bg-card rounded-t-[2rem]">
            <div>
              <h2 className="text-2xl font-bold mb-1 text-foreground">Daftar Insiden Klinis</h2>
              <p className="text-muted-foreground font-medium">Kiriman terbaru yang membutuhkan moderasi ahli</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-border bg-card hover:bg-secondary text-foreground shadow-sm">
                <MagnifyingGlass className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-border bg-card hover:bg-secondary text-foreground shadow-sm">
                <Funnel className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="p-0 flex-1 overflow-auto bg-card rounded-b-[2rem]">
            <Table>
              <TableHeader className="bg-secondary/30">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="w-[120px] text-muted-foreground font-bold py-5 pl-8">ID Pasien</TableHead>
                  <TableHead className="text-muted-foreground font-bold">Nama / Alias</TableHead>
                  <TableHead className="text-muted-foreground font-bold">Sumber Platform</TableHead>
                  <TableHead className="text-muted-foreground font-bold">Status Klinis</TableHead>
                  <TableHead className="text-muted-foreground font-bold">Tingkat Triage</TableHead>
                  <TableHead className="text-right text-muted-foreground font-bold pr-8">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReports.map((report) => (
                  <TableRow key={report.id} className="border-border hover:bg-secondary/50 transition-colors cursor-pointer">
                    <TableCell className="font-mono text-sm pl-8 py-5 text-muted-foreground font-semibold">{report.id}</TableCell>
                    <TableCell className="font-bold text-foreground">{report.user}</TableCell>
                    <TableCell className="text-muted-foreground font-medium">{report.platform}</TableCell>
                    <TableCell>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${report.status === "Baru" ? "bg-blue-50 text-blue-600 border-blue-200" :
                          report.status === "Ditinjau" ? "bg-amber-50 text-amber-600 border-amber-200" :
                            report.status === "Eskalasi" ? "bg-red-50 text-red-600 border-red-200" :
                              "bg-green-50 text-green-700 border-green-200"
                        }`}>
                        {report.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${report.priority === "Kritis" ? "text-red-700 bg-red-100" :
                          report.priority === "Tinggi" ? "text-orange-700 bg-orange-100" :
                            report.priority === "Sedang" ? "text-blue-700 bg-blue-100" :
                              "text-muted-foreground bg-secondary border border-border"
                        }`}>
                        {report.priority}
                      </span>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <Button variant="ghost" className="h-10 rounded-full gap-2 text-primary hover:bg-primary/10 font-bold">
                        Buka Rekam <ArrowUpRight className="h-4 w-4" weight="bold" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>

        {/* Analytics Summary */}
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 }} className="bg-card rounded-[2rem] border border-border shadow-sm p-8">
            <h2 className="text-xl font-bold mb-6 text-foreground">Distribusi Platform</h2>
            <div className="space-y-6">
              {[
                { name: "Instagram", value: 45, color: "bg-primary" },
                { name: "TikTok", value: 30, color: "bg-blue-500" },
                { name: "WhatsApp", value: 15, color: "bg-green-500" },
                { name: "Lainnya", value: 10, color: "bg-slate-400" },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between text-base mb-2">
                    <span className="font-bold text-foreground">{item.name}</span>
                    <span className="text-muted-foreground font-semibold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div className={`${item.color} h-3 rounded-full`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }} className="bg-card rounded-[2rem] border border-blue-200 bg-blue-50 shadow-sm p-8">
            <h2 className="text-xl font-bold mb-6 text-blue-700">Peringatan Sistem</h2>
            <ul className="space-y-5">
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <WarningCircle className="w-5 h-5 text-amber-600" weight="fill" />
                </div>
                <span className="text-base text-foreground font-medium leading-relaxed mt-1">Lonjakan kasus dilaporkan dari platform X/Twitter dalam 12 jam terakhir.</span>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-600" weight="fill" />
                </div>
                <span className="text-base text-foreground font-medium leading-relaxed mt-1">Audit keamanan privasi data medis bulanan berhasil diselesaikan.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
