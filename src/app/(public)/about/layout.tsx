import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Pelajari tentang misi, visi, dan tim di balik RuangAman — platform perlindungan cyberbullying terdepan di Indonesia.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
