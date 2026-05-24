"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Eye, EyeSlash, EnvelopeSimple, Lock, User, GoogleLogo, GithubLogo, CheckCircle } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Kata sandi tidak cocok!");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  // Password strength indicator
  const getPasswordStrength = (password: string) => {
    if (!password) return { level: 0, label: "", color: "" };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { level: 1, label: "Lemah", color: "bg-red-500" };
    if (score === 2) return { level: 2, label: "Sedang", color: "bg-amber-500" };
    if (score === 3) return { level: 3, label: "Kuat", color: "bg-blue-500" };
    return { level: 4, label: "Sangat Kuat", color: "bg-green-500" };
  };

  const strength = getPasswordStrength(formData.password);

  return (
    <>
      {/* Mobile Logo */}
      <div className="lg:hidden flex items-center gap-2 mb-10">
        <Link href="/" className="flex items-center gap-2 group">
          <ShieldCheck className="w-8 h-8 text-primary group-hover:-rotate-12 transition-transform" weight="fill" />
          <span className="font-bold text-xl tracking-tight text-foreground">RuangAman</span>
        </Link>
      </div>

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-foreground">
          Buat akun baru
        </h1>
        <p className="text-lg text-muted-foreground">
          Mulai perjalanan Anda menuju keamanan digital.
        </p>
      </div>

      {/* Social Register */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <Button
          variant="outline"
          className="h-12 rounded-2xl border-border bg-card hover:bg-secondary text-foreground font-semibold gap-2.5 shadow-sm"
        >
          <GoogleLogo className="w-5 h-5" weight="bold" />
          Google
        </Button>
        <Button
          variant="outline"
          className="h-12 rounded-2xl border-border bg-card hover:bg-secondary text-foreground font-semibold gap-2.5 shadow-sm"
        >
          <GithubLogo className="w-5 h-5" weight="bold" />
          GitHub
        </Button>
      </div>

      {/* Divider */}
      <div className="relative mb-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-background px-4 text-muted-foreground font-medium">atau daftar dengan email</span>
        </div>
      </div>

      {/* Register Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2.5">
          <Label htmlFor="name" className="text-base font-semibold text-foreground">Nama Lengkap</Label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={formData.name}
              onChange={handleChange}
              required
              className="h-13 pl-12 rounded-2xl bg-card border-border text-base focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="email" className="text-base font-semibold text-foreground">Email</Label>
          <div className="relative">
            <EnvelopeSimple className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="nama@contoh.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="h-13 pl-12 rounded-2xl bg-card border-border text-base focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="password" className="text-base font-semibold text-foreground">Kata Sandi</Label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimal 8 karakter"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
              className="h-13 pl-12 pr-12 rounded-2xl bg-card border-border text-base focus-visible:ring-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeSlash className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {formData.password && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-2 pt-1"
            >
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                      i <= strength.level ? strength.color : "bg-border"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-xs font-semibold ${
                strength.level <= 1 ? "text-red-500" :
                strength.level === 2 ? "text-amber-500" :
                strength.level === 3 ? "text-blue-500" :
                "text-green-500"
              }`}>
                Kekuatan: {strength.label}
              </p>
            </motion.div>
          )}
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="confirmPassword" className="text-base font-semibold text-foreground">Konfirmasi Kata Sandi</Label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Ulangi kata sandi"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className={`h-13 pl-12 pr-12 rounded-2xl bg-card border-border text-base focus-visible:ring-primary ${
                formData.confirmPassword && formData.password === formData.confirmPassword
                  ? "border-green-500 focus-visible:ring-green-500"
                  : formData.confirmPassword && formData.password !== formData.confirmPassword
                  ? "border-red-500 focus-visible:ring-red-500"
                  : ""
              }`}
            />
            {formData.confirmPassword && formData.password === formData.confirmPassword && (
              <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" weight="fill" />
            )}
          </div>
          {formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <p className="text-xs text-red-500 font-medium pl-1">Kata sandi tidak cocok</p>
          )}
        </div>

        {/* Terms agreement */}
        <div className="flex items-start gap-3 pt-1">
          <div
            className="w-5 h-5 mt-0.5 rounded-md border-2 border-border cursor-pointer flex items-center justify-center hover:border-primary transition-colors shrink-0 group"
            onClick={(e) => {
              const el = e.currentTarget;
              el.classList.toggle("bg-primary");
              el.classList.toggle("border-primary");
            }}
          >
            <svg className="w-3 h-3 text-white hidden group-[.bg-primary]:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-sm text-muted-foreground leading-relaxed">
            Saya menyetujui{" "}
            <Link href="/terms" className="font-semibold text-primary hover:text-primary/80">Ketentuan Layanan</Link>
            {" "}dan{" "}
            <Link href="/privacy" className="font-semibold text-primary hover:text-primary/80">Kebijakan Privasi</Link>
            {" "}RuangAman.
          </span>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-13 rounded-2xl bg-primary text-primary-foreground text-base font-semibold shadow-sm hover:-translate-y-0.5 transition-transform disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
            />
          ) : (
            "Buat Akun"
          )}
        </Button>
      </form>

      {/* Login link */}
      <p className="mt-8 text-center text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-semibold text-primary hover:text-primary/80 transition-colors">
          Masuk di sini
        </Link>
      </p>
    </>
  );
}
