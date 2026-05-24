"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, EnvelopeSimple, Phone, MapPin, ShieldCheck, Bell, Eye, Lock, CheckCircle } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <PageTransition>
      <div className="mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground"
        >
          Pengaturan Profil
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground"
        >
          Kelola informasi akun dan preferensi privasi Anda.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="bg-card rounded-[2rem] border border-border shadow-sm p-8 text-center sticky top-32">
            <Avatar className="h-24 w-24 mx-auto mb-6 border-2 border-border">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary/20 text-primary font-bold text-2xl">FA</AvatarFallback>
            </Avatar>
            <h2 className="text-2xl font-bold mb-1 text-foreground">Fandy</h2>
            <p className="text-muted-foreground font-medium mb-6">fandy@contoh.com</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 text-sm font-semibold border border-green-200 dark:border-green-800">
              <ShieldCheck className="w-4 h-4" weight="fill" />
              Akun Terverifikasi
            </div>

            <div className="mt-8 pt-6 border-t border-border space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm">
                <User className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Bergabung: September 2026</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Settings Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Personal Info */}
          <form onSubmit={handleSave} className="bg-card rounded-[2rem] border border-border shadow-sm p-8 md:p-10">
            <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-3">
              <User className="w-6 h-6 text-primary" weight="duotone" />
              Informasi Pribadi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-3">
                <Label htmlFor="fullName" className="text-base text-foreground">Nama Lengkap</Label>
                <Input id="fullName" defaultValue="Fandy" className="h-12 rounded-2xl bg-background border-border text-base px-5 focus-visible:ring-primary" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="username" className="text-base text-foreground">Username</Label>
                <Input id="username" defaultValue="fandy_safe" className="h-12 rounded-2xl bg-background border-border text-base px-5 focus-visible:ring-primary" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-base text-foreground flex items-center gap-2">
                  <EnvelopeSimple className="w-4 h-4" /> Email
                </Label>
                <Input id="email" type="email" defaultValue="fandy@contoh.com" className="h-12 rounded-2xl bg-background border-border text-base px-5 focus-visible:ring-primary" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="phone" className="text-base text-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Nomor Telepon
                </Label>
                <Input id="phone" type="tel" defaultValue="+62 812-3456-7890" className="h-12 rounded-2xl bg-background border-border text-base px-5 focus-visible:ring-primary" />
              </div>
            </div>
            <div className="space-y-3 mb-8">
              <Label htmlFor="bio" className="text-base text-foreground">Bio</Label>
              <Textarea
                id="bio"
                defaultValue="Advokator keamanan digital dan kesehatan mental."
                className="min-h-[100px] resize-none rounded-2xl bg-background border-border text-base p-5 focus-visible:ring-primary"
              />
            </div>
            <div className="flex items-center gap-4">
              <Button type="submit" className="rounded-full h-12 px-8 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 font-semibold">
                {saved ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" weight="fill" /> Tersimpan!
                  </span>
                ) : (
                  "Simpan Perubahan"
                )}
              </Button>
              <Button type="button" variant="outline" className="rounded-full h-12 px-8 border-border text-foreground hover:bg-secondary font-semibold">
                Batal
              </Button>
            </div>
          </form>

          {/* Privacy Settings */}
          <div className="bg-card rounded-[2rem] border border-border shadow-sm p-8 md:p-10">
            <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" weight="duotone" />
              Privasi & Keamanan
            </h3>
            <div className="space-y-6">
              {[
                {
                  icon: Eye,
                  title: "Profil Publik",
                  description: "Tampilkan nama dan avatar Anda di komunitas RuangAman.",
                  defaultOn: false,
                },
                {
                  icon: Bell,
                  title: "Notifikasi Email",
                  description: "Terima pembaruan status laporan dan berita edukasi melalui email.",
                  defaultOn: true,
                },
                {
                  icon: ShieldCheck,
                  title: "Autentikasi Dua Faktor",
                  description: "Tambahkan lapisan keamanan ekstra pada akun Anda.",
                  defaultOn: false,
                },
              ].map((setting, index) => (
                <ToggleSetting key={index} {...setting} />
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-card rounded-[2rem] border border-red-200 dark:border-red-900 shadow-sm p-8 md:p-10">
            <h3 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Zona Berbahaya</h3>
            <p className="text-muted-foreground mb-6">
              Tindakan di bawah ini bersifat permanen dan tidak dapat dibatalkan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="rounded-full h-12 px-8 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 font-semibold">
                Nonaktifkan Akun
              </Button>
              <Button variant="outline" className="rounded-full h-12 px-8 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 font-semibold">
                Hapus Akun Permanen
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}

/* ─── Toggle Setting Component ─── */
function ToggleSetting({
  icon: Icon,
  title,
  description,
  defaultOn,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  defaultOn: boolean;
}) {
  const [isOn, setIsOn] = useState(defaultOn);

  return (
    <div className="flex items-center justify-between p-6 rounded-2xl bg-background border border-border">
      <div className="flex items-start gap-4 max-w-[75%]">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="w-5 h-5 text-primary" weight="duotone" />
        </div>
        <div>
          <p className="font-bold text-foreground mb-1">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div
        className={`w-14 h-7 rounded-full cursor-pointer transition-colors relative flex items-center shrink-0 ${isOn ? "bg-primary" : "bg-muted"}`}
        onClick={() => setIsOn(!isOn)}
      >
        <div className={`w-5 h-5 bg-white rounded-full absolute transition-transform shadow-sm ${isOn ? "translate-x-8" : "translate-x-1"}`} />
      </div>
    </div>
  );
}
