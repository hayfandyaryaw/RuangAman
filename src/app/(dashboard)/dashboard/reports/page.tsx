"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Funnel, MagnifyingGlass, Eye, ArrowUpRight, WarningCircle, CheckCircle, ClockClockwise, ArrowsClockwise } from "@phosphor-icons/react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState } from "react";

const allReports = [
  { id: "RA-92847X", date: "12 Okt 2026", platform: "Instagram", type: "Pelecehan Verbal", status: "Sedang Ditinjau", priority: "Tinggi" },
  { id: "RA-83741Y", date: "28 Sep 2026", platform: "Grup WhatsApp", type: "Ancaman", status: "Selesai", priority: "Kritis" },
  { id: "RA-76234Z", date: "15 Sep 2026", platform: "TikTok", type: "Penyebaran Foto", status: "Selesai", priority: "Tinggi" },
  { id: "RA-69871W", date: "02 Sep 2026", platform: "Twitter/X", type: "Doxxing", status: "Eskalasi", priority: "Kritis" },
  { id: "RA-61234V", date: "20 Agu 2026", platform: "Facebook", type: "Intimidasi", status: "Selesai", priority: "Sedang" },
  { id: "RA-58234U", date: "10 Agu 2026", platform: "Instagram", type: "Impersonasi", status: "Selesai", priority: "Rendah" },
];

export default function ReportsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReports = allReports.filter(
    (r) =>
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusIcon = (status: string) => {
    switch (status) {
      case "Selesai":
        return <CheckCircle className="w-4 h-4" weight="fill" />;
      case "Sedang Ditinjau":
        return <ClockClockwise className="w-4 h-4" weight="bold" />;
      case "Eskalasi":
        return <WarningCircle className="w-4 h-4" weight="fill" />;
      default:
        return <ArrowsClockwise className="w-4 h-4" />;
    }
  };

  return (
    <PageTransition>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground"
          >
            Riwayat Laporan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Pantau status semua laporan insiden yang pernah Anda kirimkan.
          </motion.p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="search"
              placeholder="Cari laporan..."
              className="pl-12 w-full md:w-72 rounded-full bg-card border-border focus-visible:ring-primary h-12 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-border bg-card hover:bg-secondary text-foreground shadow-sm">
            <Funnel className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Laporan", value: allReports.length, color: "text-foreground" },
          { label: "Sedang Diproses", value: allReports.filter(r => r.status === "Sedang Ditinjau").length, color: "text-amber-600" },
          { label: "Eskalasi", value: allReports.filter(r => r.status === "Eskalasi").length, color: "text-red-600" },
          { label: "Selesai", value: allReports.filter(r => r.status === "Selesai").length, color: "text-green-600" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            className="bg-card rounded-2xl p-5 border border-border shadow-sm"
          >
            <p className="text-sm text-muted-foreground font-medium mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Reports Table */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-[2rem] border border-border shadow-sm overflow-hidden"
      >
        <Table>
          <TableHeader className="bg-secondary/30">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground font-bold py-5 pl-8">ID Laporan</TableHead>
              <TableHead className="text-muted-foreground font-bold">Tanggal</TableHead>
              <TableHead className="text-muted-foreground font-bold">Platform</TableHead>
              <TableHead className="text-muted-foreground font-bold">Jenis Insiden</TableHead>
              <TableHead className="text-muted-foreground font-bold">Status</TableHead>
              <TableHead className="text-muted-foreground font-bold">Prioritas</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.map((report) => (
              <TableRow key={report.id} className="border-border hover:bg-secondary/50 transition-colors cursor-pointer">
                <TableCell className="font-mono text-sm pl-8 py-5 text-muted-foreground font-semibold">{report.id}</TableCell>
                <TableCell className="text-muted-foreground font-medium">{report.date}</TableCell>
                <TableCell className="font-bold text-foreground">{report.platform}</TableCell>
                <TableCell className="text-muted-foreground font-medium">{report.type}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    report.status === "Selesai" ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800" :
                    report.status === "Sedang Ditinjau" ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800" :
                    "bg-red-50 text-red-600 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800"
                  }`}>
                    {statusIcon(report.status)}
                    {report.status}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    report.priority === "Kritis" ? "text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-950" :
                    report.priority === "Tinggi" ? "text-orange-700 bg-orange-100 dark:text-orange-400 dark:bg-orange-950" :
                    report.priority === "Sedang" ? "text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-950" :
                    "text-muted-foreground bg-secondary border border-border"
                  }`}>
                    {report.priority}
                  </span>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <Button variant="ghost" className="h-10 rounded-full gap-2 text-primary hover:bg-primary/10 font-bold">
                    <Eye className="h-4 w-4" weight="bold" /> Detail
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredReports.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground font-medium">Tidak ada laporan yang cocok dengan pencarian Anda.</p>
          </div>
        )}
      </motion.div>
    </PageTransition>
  );
}
