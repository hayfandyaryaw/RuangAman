"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Phone, ChatCircle, Globe, EnvelopeSimple, Heartbeat, ShieldPlus, UsersThree, ArrowRight } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Link from "next/link";

const urgentResources = [
  {
    title: "Telepon Pelayanan Sosial Anak (TePSA)",
    description: "Layanan pengaduan dan konsultasi perlindungan anak oleh Kementerian Sosial. Tersedia 24 jam.",
    contact: "Hubungi 119 ext. 8",
    icon: Phone,
    color: "bg-red-500/10 text-red-600",
    buttonText: "Hubungi Sekarang",
  },
  {
    title: "Hotline KPAI",
    description: "Komisi Perlindungan Anak Indonesia menerima pengaduan terkait kekerasan terhadap anak termasuk cyberbullying.",
    contact: "Hubungi (021) 31901556",
    icon: ChatCircle,
    color: "bg-primary/10 text-primary",
    buttonText: "Hubungi KPAI",
  },
];

const organizations = [
  {
    title: "KPAI",
    description: "Komisi Perlindungan Anak Indonesia — lembaga negara yang menangani pengaduan dan perlindungan hak anak.",
    icon: ShieldPlus,
    website: "https://www.kpai.go.id",
  },
  {
    title: "Sejiwa",
    description: "Yayasan Semai Jiwa Amini — organisasi yang fokus pada pencegahan dan penanganan bullying di Indonesia.",
    icon: Heartbeat,
    website: "https://sejiwa.org",
  },
  {
    title: "Into The Light",
    description: "Komunitas yang bergerak dalam pencegahan bunuh diri dan peningkatan kesadaran kesehatan mental di Indonesia.",
    icon: Globe,
    website: "https://www.intothelightid.org",
  },
  {
    title: "Yayasan Pulih",
    description: "Lembaga yang menyediakan layanan pemulihan psikologis bagi individu dan komunitas yang mengalami kekerasan.",
    icon: UsersThree,
    website: "https://www.yayasanpulih.org",
  },
];

export default function SupportPage() {
  return (
    <PageTransition>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative bg-background">
        
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
          >
            Pusat Informasi Bantuan
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-foreground"
          >
            Informasi <span className="text-primary">Bantuan.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
          >
            Temukan informasi layanan bantuan dan lembaga perlindungan yang tersedia di Indonesia.
          </motion.p>
        </div>

        {/* Urgent Help Section */}
        <section className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4 text-foreground"
          >
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
              <Phone className="text-red-500 w-6 h-6" weight="fill" /> 
            </div>
            Layanan Darurat
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {urgentResources.map((resource, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="glass-card-hover bg-card rounded-[2rem] border border-border shadow-sm p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-8 group"
              >
                <div className={`p-6 rounded-3xl ${resource.color}`}>
                  <resource.icon className="w-10 h-10" weight="duotone" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">{resource.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{resource.description}</p>
                  <p className="text-xl font-semibold pt-4 text-foreground">{resource.contact}</p>
                </div>
                <Button className="w-full md:w-auto rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm h-14 px-8 whitespace-nowrap mt-4 md:mt-0 font-medium">
                  {resource.buttonText}
                </Button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trusted Organizations */}
        <section className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4 text-foreground"
          >
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Globe className="text-blue-500 w-6 h-6" weight="fill" /> 
            </div>
            Lembaga dan Organisasi Terkait
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {organizations.map((org, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="glass-card-hover bg-card border border-border shadow-sm rounded-[2rem] p-8 flex flex-col h-full group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <org.icon className="w-8 h-8" weight="duotone" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">{org.title}</h3>
                <p className="text-muted-foreground leading-relaxed flex-1 mb-8">
                  {org.description}
                </p>
                <a href={org.website} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full rounded-full h-12 bg-card border-border hover:bg-secondary text-foreground font-medium group-hover:border-primary/50 transition-colors">
                    Kunjungi Situs
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Support */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary/5 rounded-[3rem] p-12 md:p-20 text-center max-w-5xl mx-auto border border-primary/10 relative overflow-hidden shadow-sm"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20">
            <EnvelopeSimple className="w-10 h-10 text-primary" weight="duotone" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Butuh Bantuan Lebih Lanjut?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Jika kamu membutuhkan bantuan lebih lanjut, jangan ragu untuk menghubungi lembaga-lembaga di atas atau membuat laporan melalui platform kami.
          </p>
          <Link href="/report">
            <Button size="lg" className="rounded-full h-16 px-10 text-lg gap-3 bg-primary text-primary-foreground shadow-sm hover:-translate-y-1 transition-transform font-medium">
              Buat Laporan <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </motion.section>
      </div>
    </PageTransition>
  );
}
