"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { BookOpenText, PlayCircle, Clock, ArrowRight, BookmarkSimple, Trash } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const initialSavedArticles = [
  {
    id: 1,
    title: "Mengamankan Akun Media Sosial Anda",
    excerpt: "Panduan langkah demi langkah untuk meninjau pengaturan privasi Anda dan mencegah akses tidak sah.",
    readTime: "8 mnt baca",
    category: "Privasi Digital",
    type: "article",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    savedDate: "10 Okt 2026",
  },
  {
    id: 2,
    title: "Mengenali Tanda-Tanda Cyberbullying",
    excerpt: "Pelajari cara mengenali tanda-tanda pelecehan digital yang tersembunyi dan pahami kapan intervensi diperlukan.",
    readTime: "5 mnt baca",
    category: "Memahami Cyberbullying",
    type: "article",
    color: "bg-primary/10 text-primary",
    savedDate: "08 Okt 2026",
  },
  {
    id: 3,
    title: "Menghadapi Pelecehan Online",
    excerpt: "Strategi untuk mengelola dampak emosional dari cyberbullying dan membangun kembali kepercayaan diri digital Anda.",
    readTime: "6 mnt baca",
    category: "Kesehatan Mental",
    type: "video",
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    savedDate: "05 Okt 2026",
  },
  {
    id: 4,
    title: "Cara Berbicara dengan Remaja Tentang Keamanan Online",
    excerpt: "Saran praktis bagi orang tua untuk memulai percakapan terbuka tentang batasan digital.",
    readTime: "10 mnt baca",
    category: "Orang Tua & Pendidik",
    type: "article",
    color: "bg-primary/10 text-primary",
    savedDate: "01 Okt 2026",
  },
];

export default function SavedPage() {
  const [savedArticles, setSavedArticles] = useState(initialSavedArticles);

  const removeArticle = (id: number) => {
    setSavedArticles(savedArticles.filter((a) => a.id !== id));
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
            Sumber Tersimpan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Koleksi artikel dan modul yang telah Anda simpan untuk dibaca nanti.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold"
        >
          <BookmarkSimple className="w-4 h-4" weight="fill" />
          {savedArticles.length} item tersimpan
        </motion.div>
      </div>

      {savedArticles.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-[2rem] border border-border shadow-sm p-16 text-center"
        >
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <BookmarkSimple className="w-10 h-10 text-muted-foreground" weight="duotone" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-foreground">Belum ada sumber tersimpan</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Kunjungi pusat edukasi dan simpan artikel atau modul yang menarik untuk Anda.
          </p>
          <Link href="/education">
            <Button className="rounded-full h-12 px-8 bg-primary text-primary-foreground shadow-sm">
              Jelajahi Edukasi
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="bg-card rounded-[2rem] overflow-hidden group flex flex-col border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`h-40 w-full flex items-center justify-center p-6 relative ${article.color}`}>
                {article.type === "video" ? (
                  <PlayCircle className="w-16 h-16 group-hover:scale-110 transition-transform duration-500 opacity-80" weight="duotone" />
                ) : (
                  <BookOpenText className="w-16 h-16 group-hover:scale-110 transition-transform duration-500 opacity-80" weight="duotone" />
                )}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/50 backdrop-blur-md text-foreground text-xs font-semibold border border-border/50 shadow-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors text-foreground">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <div className="flex items-center text-xs font-medium text-muted-foreground gap-4">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </span>
                    <span>Disimpan: {article.savedDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeArticle(article.id)}
                      className="h-9 w-9 rounded-full text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      <Trash className="w-4 h-4" />
                    </Button>
                    <Link href={`/education/${article.id}`}>
                      <Button variant="ghost" className="rounded-full gap-1.5 text-primary hover:bg-primary/10 font-semibold text-sm h-9 px-3">
                        Baca <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
