"use client";

import { useState, useMemo } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldWarning, Warning, ArrowRight, ArrowLeft, CheckCircle, UploadSimple } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function ReportIncidentPage() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(true);

  const reportId = useMemo(() => {
    return `RA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    platform: "",
    description: "",
    evidenceUrl: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ ...formData, isAnonymous });
    setIsSubmitted(true);
  };

  const nextStep = () => {
    if (step === 2 && (!formData.platform || formData.description.length < 20)) {
      alert("Harap berikan nama platform dan minimal 20 karakter deskripsi.");
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <PageTransition>
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative bg-background">
        <div className="mb-16 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
          >
            Formulir Pelaporan
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground"
          >
            Lapor <span className="text-primary">Insiden.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
          >
            Gunakan formulir ini untuk melaporkan kasus cyberbullying. Kamu bisa memilih untuk melapor secara anonim.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Alert variant="destructive" className="mb-12 bg-red-500/5 text-red-600 border-red-500/20 rounded-2xl p-6 shadow-sm">
            <Warning className="h-6 w-6" />
            <AlertTitle className="text-lg font-bold mb-2">Perhatian</AlertTitle>
            <AlertDescription className="text-base text-red-600/80">
              Jika kamu atau orang lain berada dalam bahaya, segera hubungi layanan darurat di nomor 119 atau 110.
            </AlertDescription>
          </Alert>
        </motion.div>

        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-[3rem] border border-green-500/20 p-12 md:p-20 text-center shadow-sm"
          >
            <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12" weight="fill" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Laporan Berhasil Dikirim</h2>
            <p className="text-xl text-muted-foreground mb-8">
              ID Laporan kamu adalah <strong className="font-mono text-primary bg-primary/10 px-2 py-1 rounded">#{reportId}</strong>.
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Laporan kamu telah berhasil dikirim. Terima kasih sudah berani melapor. Simpan ID laporan di atas untuk pengecekan status di kemudian hari.
            </p>
            <Button onClick={() => window.location.href = "/"} className="rounded-full h-14 px-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-medium">
              Kembali ke Beranda
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <div className="sticky top-32 space-y-8">
                <div className="flex flex-col gap-6">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-4 group">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                        step === s 
                          ? "bg-primary text-primary-foreground shadow-sm scale-110" 
                          : step > s 
                            ? "bg-primary/10 text-primary" 
                            : "bg-secondary text-muted-foreground"
                      }`}>
                        {step > s ? <CheckCircle weight="bold" className="w-6 h-6" /> : s}
                      </div>
                      <span className={`text-xl font-medium transition-colors ${step === s ? "text-foreground" : "text-muted-foreground"}`}>
                        {s === 1 ? "Informasi Pelapor" : s === 2 ? "Detail Kejadian" : "Unggah Bukti"}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-primary/5 rounded-[2rem] p-8 mt-12 border border-primary/10 shadow-sm">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-3 text-foreground">
                    <ShieldWarning className="w-6 h-6 text-primary" weight="duotone" />
                    Kerahasiaan Laporan
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Semua laporan bersifat rahasia. Data yang kamu berikan hanya akan digunakan untuk keperluan penanganan laporan dan tidak akan disebarluaskan.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="bg-card rounded-[3rem] p-8 md:p-12 border border-border shadow-sm">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold mb-2 text-foreground">
                    {step === 1 && "Langkah 1: Informasi Kontak"}
                    {step === 2 && "Langkah 2: Detail Kejadian"}
                    {step === 3 && "Langkah 3: Lampiran Bukti (Opsional)"}
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    {step === 1 && "Pilih bagaimana kamu ingin mengidentifikasi diri."}
                    {step === 2 && "Ceritakan apa yang terjadi secara detail."}
                    {step === 3 && "Unggah tangkapan layar atau dokumen pendukung terkait."}
                  </p>
                </div>
                
                <form onSubmit={onSubmit} className="space-y-8">
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                      <div className="flex flex-row items-center justify-between rounded-[2rem] border border-border p-6 md:p-8 bg-secondary/30 shadow-sm">
                        <div className="space-y-1 max-w-[70%]">
                          <Label className="text-xl font-bold cursor-pointer block mb-2 text-foreground" onClick={() => setIsAnonymous(!isAnonymous)}>
                            Kirim Secara Anonim
                          </Label>
                          <p className="text-muted-foreground">
                            Identitasmu akan disembunyikan sepenuhnya.
                          </p>
                        </div>
                        <div 
                          className={`w-16 h-8 rounded-full cursor-pointer transition-colors relative flex items-center ${isAnonymous ? "bg-primary" : "bg-muted"}`}
                          onClick={() => setIsAnonymous(!isAnonymous)}
                        >
                          <div className={`w-6 h-6 bg-white rounded-full absolute transition-transform shadow-sm ${isAnonymous ? "translate-x-9" : "translate-x-1"}`} />
                        </div>
                      </div>

                      {!isAnonymous && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-6">
                          <div className="space-y-3">
                            <Label htmlFor="name" className="text-lg text-foreground">Nama Lengkap</Label>
                            <Input id="name" name="name" placeholder="Masukkan nama lengkap" value={formData.name} onChange={handleInputChange} className="h-14 rounded-2xl bg-card border-border text-lg px-6 focus-visible:ring-primary" />
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="email" className="text-lg text-foreground">Alamat Email</Label>
                            <Input id="email" name="email" type="email" placeholder="contoh@email.com" value={formData.email} onChange={handleInputChange} className="h-14 rounded-2xl bg-card border-border text-lg px-6 focus-visible:ring-primary" />
                            <p className="text-muted-foreground text-sm pl-2">Email hanya digunakan untuk memberitahu pembaruan status laporan.</p>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                      <div className="space-y-3">
                        <Label htmlFor="platform" className="text-lg text-foreground">Platform / Media Sosial <span className="text-primary">*</span></Label>
                        <Input id="platform" name="platform" placeholder="mis. Instagram, X/Twitter, Grup WhatsApp" required value={formData.platform} onChange={handleInputChange} className="h-14 rounded-2xl bg-card border-border text-lg px-6 focus-visible:ring-primary" />
                        <p className="text-muted-foreground text-sm pl-2">Di mana kejadian tersebut terjadi?</p>
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="description" className="text-lg text-foreground">Deskripsi Kejadian <span className="text-primary">*</span></Label>
                        <Textarea 
                          id="description" 
                          name="description" 
                          placeholder="Ceritakan apa yang terjadi, siapa yang terlibat, dan kapan kejadiannya." 
                          className="min-h-[200px] resize-none rounded-2xl bg-card border-border text-lg p-6 focus-visible:ring-primary"
                          required
                          minLength={20}
                          value={formData.description}
                          onChange={handleInputChange}
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                      <div className="space-y-3">
                        <Label htmlFor="evidenceUrl" className="text-lg text-foreground">Tautan Referensi (Opsional)</Label>
                        <Input id="evidenceUrl" name="evidenceUrl" placeholder="https://" value={formData.evidenceUrl} onChange={handleInputChange} className="h-14 rounded-2xl bg-card border-border text-lg px-6 focus-visible:ring-primary" />
                        <p className="text-muted-foreground text-sm pl-2">Tautan langsung ke postingan atau profil terkait.</p>
                      </div>
                      
                      <div className="border-2 border-dashed border-border rounded-[2rem] p-12 text-center hover:bg-secondary/50 transition-colors cursor-pointer bg-secondary/20">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                          <UploadSimple className="w-8 h-8" weight="bold" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">Unggah Bukti</h3>
                        <p className="text-muted-foreground">Tarik dan lepas gambar di sini, atau klik untuk memilih file.</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex justify-between pt-8 border-t border-border">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={prevStep}
                      disabled={step === 1}
                      className="rounded-full h-14 px-8 text-lg bg-card border-border text-foreground hover:bg-secondary gap-2"
                    >
                      <ArrowLeft className="w-5 h-5" /> Kembali
                    </Button>
                    
                    {step < 3 ? (
                      <Button type="button" onClick={nextStep} className="rounded-full h-14 px-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-sm">
                        Selanjutnya <ArrowRight className="w-5 h-5" />
                      </Button>
                    ) : (
                      <Button type="submit" className="rounded-full h-14 px-8 text-lg bg-primary text-primary-foreground shadow-sm gap-2 hover:-translate-y-1 transition-transform">
                        Kirim Laporan <ShieldWarning className="w-5 h-5" />
                      </Button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
