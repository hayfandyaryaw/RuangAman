"use client";

import { useState } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MagnifyingGlass, BookOpenText, PlayCircle, Clock } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const categories = ["Semua", "Memahami Cyberbullying", "Privasi Digital", "Kesehatan Mental", "Orang Tua & Pendidik"];

const articles = [
  {
    id: 1,
    title: "Mengenali Tanda-Tanda Cyberbullying",
    excerpt: "Pelajari cara mengenali tanda-tanda pelecehan digital yang tersembunyi dan pahami kapan intervensi diperlukan.",
    category: "Memahami Cyberbullying",
    readTime: "5 mnt baca",
    type: "article",
    color: "bg-primary/10 text-primary",
  },
  {
    id: 2,
    title: "Mengamankan Akun Media Sosial Anda",
    excerpt: "Panduan langkah demi langkah untuk meninjau pengaturan privasi Anda dan mencegah akses tidak sah ke profil online Anda.",
    category: "Privasi Digital",
    readTime: "8 mnt baca",
    type: "article",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    id: 3,
    title: "Menghadapi Pelecehan Online",
    excerpt: "Strategi untuk mengelola dampak emosional dari cyberbullying dan membangun kembali kepercayaan diri digital Anda.",
    category: "Kesehatan Mental",
    readTime: "6 mnt baca",
    type: "video",
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  },
  {
    id: 4,
    title: "Cara Berbicara dengan Remaja Tentang Keamanan Online",
    excerpt: "Saran praktis bagi orang tua untuk memulai percakapan terbuka tentang batasan digital dan pengalaman online.",
    category: "Orang Tua & Pendidik",
    readTime: "10 mnt baca",
    type: "article",
    color: "bg-primary/10 text-primary",
  },
];

export default function EducationHub() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "Semua" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative bg-background">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground">
              Pusat <span className="text-primary">Edukasi.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Kumpulan artikel dan panduan tentang cyberbullying, keamanan digital, dan cara menghadapinya.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-auto relative"
          >
            <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="search" 
              placeholder="Cari artikel..." 
              className="pl-12 w-full md:w-96 rounded-full bg-card border-border focus-visible:ring-primary h-14 text-lg shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>
        </div>

        <div className="flex overflow-x-auto pb-4 mb-12 gap-3 no-scrollbar">
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              className={`rounded-full whitespace-nowrap h-12 px-6 text-sm md:text-base transition-all duration-300 font-medium ${
                activeCategory === category 
                  ? "bg-primary text-primary-foreground border-transparent shadow-sm" 
                  : "bg-card border-border hover:bg-secondary text-foreground"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={article.id} 
              className="glass-card-hover bg-card rounded-[2rem] overflow-hidden group flex flex-col cursor-pointer border border-border shadow-sm"
            >
              <div className={`h-64 w-full flex items-center justify-center p-8 relative ${article.color}`}>
                {article.type === "video" ? (
                  <PlayCircle className="w-20 h-20 group-hover:scale-110 transition-transform duration-500 opacity-80" weight="duotone" />
                ) : (
                  <BookOpenText className="w-20 h-20 group-hover:scale-110 transition-transform duration-500 opacity-80" weight="duotone" />
                )}
                <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/90 dark:bg-black/50 backdrop-blur-md text-foreground text-sm font-semibold border border-border/50 shadow-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-8 md:p-10 flex-1 flex flex-col">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2 text-foreground">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-lg mb-8 line-clamp-3 leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                <div className="flex justify-between items-center pt-6 border-t border-border mt-auto">
                  <div className="flex items-center text-sm font-medium text-muted-foreground gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{article.readTime}</span>
                  </div>
                  <Button variant="ghost" className="rounded-full gap-2 text-primary hover:bg-primary/10 hover:text-primary font-semibold cursor-default opacity-60">
                    Segera Hadir
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredArticles.length === 0 && (
            <div className="col-span-full py-32 text-center bg-card border border-border rounded-[2rem] shadow-sm">
              <p className="text-xl text-muted-foreground mb-6 font-medium">Tidak ada sumber daya yang cocok dengan pencarian Anda.</p>
              <Button 
                variant="outline" 
                className="rounded-full bg-card border-border hover:bg-secondary text-foreground"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("Semua");
                }}
              >
                Hapus Filter
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
