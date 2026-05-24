import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RuangAman — Platform Pelaporan dan Edukasi Cyberbullying",
    template: "%s | RuangAman",
  },
  description:
    "Platform pelaporan dan edukasi cyberbullying untuk membantu korban melaporkan kasus secara aman dan mendapatkan informasi bantuan.",
  keywords: [
    "cyberbullying",
    "keamanan digital",
    "kesehatan mental",
    "lapor cyberbullying",
    "anti bullying",
    "RuangAman",
    "dukungan online",
    "privasi digital",
  ],
  authors: [{ name: "RuangAman" }],
  creator: "RuangAman",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://ruangaman.id",
    siteName: "RuangAman",
    title: "RuangAman — Platform Pelaporan dan Edukasi Cyberbullying",
    description:
      "Platform pelaporan dan edukasi cyberbullying untuk membantu korban melaporkan kasus secara aman dan mendapatkan informasi bantuan.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RuangAman — Platform Pelaporan dan Edukasi Cyberbullying",
    description:
      "Platform pelaporan dan edukasi cyberbullying untuk membantu korban melaporkan kasus secara aman.",
    creator: "@RuangAman",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <div className="min-h-full flex flex-col">{children}</div>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
