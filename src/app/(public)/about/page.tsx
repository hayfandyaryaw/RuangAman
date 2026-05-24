"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Heart, BookOpen, ChatCircleDots, Users, Target, Lightbulb, ArrowRight, Warning, GraduationCap, UsersThree, GlobeHemisphereWest, Heartbeat } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "Pelaporan Anonim",
    description: "Pengguna dapat melaporkan kasus cyberbullying tanpa harus mencantumkan identitas pribadi, sehingga korban merasa lebih aman untuk bercerita.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: BookOpen,
    title: "Edukasi Cyberbullying",
    description: "Menyediakan materi edukatif tentang apa itu cyberbullying, jenis-jenisnya, dampaknya, serta cara menghadapi dan mencegahnya.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: ChatCircleDots,
    title: "Informasi Bantuan",
    description: "Menghubungkan korban dengan lembaga dan layanan konseling yang tersedia, seperti hotline kesehatan jiwa dan lembaga perlindungan anak.",
    color: "bg-teal-500/10 text-teal-500",
  },
  {
    icon: Heart,
    title: "Dukungan Emosional",
    description: "Menyediakan ruang bagi korban untuk mendapatkan dukungan melalui artikel self-help, tips pemulihan, dan informasi profesional yang bisa dihubungi.",
    color: "bg-rose-500/10 text-rose-500",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-background">
        <div className="absolute top-0 right-0 w-full h-[60vh] bg-gradient-to-b from-primary/5 to-transparent -z-10" />
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8"
            >
              Tentang RuangAman
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1] text-foreground"
            >
              Apa Itu <span className="text-primary">RuangAman</span>?
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl"
            >
              RuangAman adalah website yang dirancang sebagai wadah pelaporan dan edukasi tentang cyberbullying. Platform ini dikembangkan sebagai bagian dari penelitian skripsi untuk menjawab kebutuhan akan ruang digital yang aman bagi korban perundungan daring.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Latar Belakang */}
      <section className="py-24 bg-secondary">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-[2rem] p-10 md:p-12 border border-border shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                <Warning className="w-8 h-8 text-primary" weight="duotone" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Latar Belakang</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Cyberbullying merupakan salah satu permasalahan serius di era digital. Data dari berbagai survei menunjukkan bahwa banyak anak dan remaja di Indonesia pernah mengalami perundungan secara daring, baik melalui media sosial, pesan instan, maupun platform lainnya.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sayangnya, banyak korban yang enggan melapor karena merasa takut, malu, atau tidak tahu harus melapor ke mana. Kondisi inilah yang melatarbelakangi pembuatan RuangAman.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-card rounded-[2rem] p-10 md:p-12 border border-border shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8">
                <Lightbulb className="w-8 h-8 text-blue-500" weight="duotone" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Tujuan Pengembangan</h2>
              <ul className="text-lg text-muted-foreground leading-relaxed space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold mt-0.5">1.</span>
                  <span>Menyediakan platform pelaporan cyberbullying yang mudah digunakan dan menjaga privasi pelapor.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold mt-0.5">2.</span>
                  <span>Meningkatkan kesadaran masyarakat tentang bahaya cyberbullying melalui konten edukasi.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold mt-0.5">3.</span>
                  <span>Memberikan informasi tentang layanan bantuan profesional yang dapat diakses oleh korban.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Misi & Visi */}
      <section className="py-24 bg-background">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-[2rem] p-10 md:p-12 border border-border shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-primary" weight="duotone" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Misi</h2>
              <ul className="text-lg text-muted-foreground leading-relaxed space-y-3">
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Membantu korban cyberbullying untuk melaporkan kasusnya secara mudah dan aman.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Menyebarkan edukasi tentang cyberbullying agar masyarakat lebih waspada dan peduli.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Menyediakan akses informasi tentang bantuan profesional bagi yang membutuhkan.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-card rounded-[2rem] p-10 md:p-12 border border-border shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8">
                <Users className="w-8 h-8 text-blue-500" weight="duotone" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Visi</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Menjadi platform yang dapat membantu mengurangi kasus cyberbullying di Indonesia dengan menyediakan sarana pelaporan, edukasi, dan dukungan yang mudah diakses oleh siapa saja, khususnya anak-anak dan remaja yang menjadi kelompok paling rentan terhadap perundungan daring.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fitur Utama */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground"
            >
              Fitur <span className="text-primary">Utama</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              Beberapa fitur yang tersedia di platform RuangAman untuk membantu pengguna.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-[2rem] p-8 border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-7 h-7" weight="duotone" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sasaran Pengguna */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground"
            >
              Sasaran <span className="text-primary">Pengguna</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              Platform ini ditujukan untuk berbagai kalangan yang terdampak oleh permasalahan cyberbullying.
            </motion.p>
          </div>

          <div className="space-y-6">
            {/* Row 1: 60/40 */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-3 bg-card rounded-[2rem] p-10 border border-border shadow-sm group hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <GraduationCap className="w-7 h-7 text-primary" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">Pelajar dan Mahasiswa</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Kelompok usia yang paling rentan mengalami cyberbullying, baik di lingkungan sekolah maupun media sosial. Platform ini menyediakan tempat yang aman untuk melaporkan dan mendapatkan bantuan.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="md:col-span-2 bg-card rounded-[2rem] p-10 border border-border shadow-sm group hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <UsersThree className="w-7 h-7 text-teal-500" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">Orang Tua dan Guru</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Pihak yang perlu memahami cyberbullying agar dapat mendampingi dan melindungi anak-anak dari ancaman digital.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Row 2: 40/60 */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-2 bg-card rounded-[2rem] p-10 border border-border shadow-sm group hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <GlobeHemisphereWest className="w-7 h-7 text-blue-500" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">Masyarakat Umum</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Siapa saja yang ingin belajar tentang cyberbullying atau membutuhkan sarana pelaporan.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="md:col-span-3 bg-card rounded-[2rem] p-10 border border-border shadow-sm group hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <Heartbeat className="w-7 h-7 text-rose-500" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">Korban Cyberbullying</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Individu yang sedang atau pernah mengalami perundungan daring dan membutuhkan akses ke pelaporan serta informasi layanan bantuan profesional.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary/5 rounded-[3rem] p-12 md:p-20 text-center border border-primary/10 shadow-sm relative overflow-hidden"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20">
              <ShieldCheck className="w-10 h-10 text-primary" weight="duotone" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Laporkan Cyberbullying Sekarang
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Jika kamu atau seseorang yang kamu kenal mengalami cyberbullying, jangan ragu untuk melapor. Identitasmu akan dijaga kerahasiaannya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/report">
                <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg bg-primary text-primary-foreground shadow-sm hover:-translate-y-1 transition-transform gap-2 font-medium">
                  Buat Laporan <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/education">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg bg-card border-border hover:bg-secondary text-foreground font-medium">
                  Pelajari Cyberbullying
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
