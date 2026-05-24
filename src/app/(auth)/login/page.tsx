"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Eye, EyeSlash, EnvelopeSimple, Lock, GoogleLogo, GithubLogo } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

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
          Selamat datang kembali
        </h1>
        <p className="text-lg text-muted-foreground">
          Masuk ke akun Anda untuk melanjutkan.
        </p>
      </div>

      {/* Social Login */}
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
          <span className="bg-background px-4 text-muted-foreground font-medium">atau masuk dengan email</span>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2.5">
          <Label htmlFor="email" className="text-base font-semibold text-foreground">Email</Label>
          <div className="relative">
            <EnvelopeSimple className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="nama@contoh.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-13 pl-12 rounded-2xl bg-card border-border text-base focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-base font-semibold text-foreground">Kata Sandi</Label>
            <Link href="#" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
              Lupa kata sandi?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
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
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-3">
          <div
            className="w-5 h-5 rounded-md border-2 border-border cursor-pointer flex items-center justify-center hover:border-primary transition-colors group"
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
          <span className="text-sm text-muted-foreground font-medium">Ingat saya selama 30 hari</span>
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
            "Masuk"
          )}
        </Button>
      </form>

      {/* Register link */}
      <p className="mt-8 text-center text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/register" className="font-semibold text-primary hover:text-primary/80 transition-colors">
          Daftar sekarang
        </Link>
      </p>
    </>
  );
}
