"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Penerimaan Ketentuan",
    content: [
      "Dengan mengakses dan menggunakan platform RuangAman, Anda menyetujui untuk terikat dengan ketentuan layanan ini. Jika Anda tidak setuju dengan salah satu atau seluruh ketentuan ini, mohon untuk tidak menggunakan layanan kami.",
      "Ketentuan ini berlaku untuk semua pengunjung, pengguna terdaftar, dan pihak lain yang mengakses atau menggunakan platform.",
    ],
  },
  {
    title: "2. Deskripsi Layanan",
    content: [
      "RuangAman menyediakan layanan berikut:",
      "• **Platform Pelaporan**: Sistem pelaporan insiden cyberbullying yang aman dan privat, dengan opsi anonimitas penuh.",
      "• **Pusat Edukasi**: Kumpulan artikel, panduan, dan sumber daya berbasis bukti tentang keamanan digital dan kesehatan mental.",
      "• **Dukungan Klinis**: Akses ke layanan konseling dan dukungan profesional melalui mitra kesehatan mental kami.",
      "• **Dashboard Pengguna**: Panel pribadi untuk melacak status laporan dan menyimpan sumber daya edukasi.",
    ],
  },
  {
    title: "3. Akun Pengguna",
    content: [
      "Untuk mengakses beberapa fitur platform, Anda mungkin perlu membuat akun. Anda bertanggung jawab untuk:",
      "• Menjaga kerahasiaan informasi login Anda.",
      "• Memberikan informasi yang akurat dan terkini saat pendaftaran.",
      "• Memberitahu kami segera jika terjadi penggunaan tidak sah terhadap akun Anda.",
      "• Semua aktivitas yang terjadi di bawah akun Anda.",
      "RuangAman berhak menangguhkan atau menghapus akun yang melanggar ketentuan ini.",
    ],
  },
  {
    title: "4. Pelaporan Insiden",
    content: [
      "Saat menggunakan fitur pelaporan insiden, Anda menyetujui bahwa:",
      "• Semua informasi yang Anda berikan harus akurat dan jujur sesuai pengetahuan Anda.",
      "• Laporan palsu atau menyesatkan secara sengaja dapat mengakibatkan penangguhan akun.",
      "• Tim kami akan meninjau setiap laporan sesuai dengan prosedur standar operasional yang berlaku.",
      "• Waktu respons dapat bervariasi tergantung tingkat urgensi dan kompleksitas kasus.",
      "• Dalam kasus darurat, kami dapat merujuk laporan kepada pihak berwenang sesuai kewajiban hukum.",
    ],
  },
  {
    title: "5. Konten Pengguna",
    content: [
      "Anda mempertahankan hak kepemilikan atas konten yang Anda kirimkan ke platform. Namun, dengan mengirimkan konten, Anda memberikan RuangAman lisensi non-eksklusif untuk:",
      "• Memproses dan menyimpan konten untuk tujuan penanganan laporan.",
      "• Menggunakan data yang telah dianonimkan untuk keperluan riset dan peningkatan layanan.",
      "• Menyimpan salinan cadangan sesuai kebijakan retensi data kami.",
    ],
  },
  {
    title: "6. Larangan Penggunaan",
    content: [
      "Anda dilarang menggunakan platform untuk:",
      "• Mengirim laporan palsu atau menyesatkan secara sengaja.",
      "• Melakukan tindakan yang mengganggu operasi atau keamanan platform.",
      "• Mengakses data atau akun pengguna lain tanpa izin.",
      "• Menggunakan platform untuk tujuan yang melanggar hukum atau peraturan yang berlaku.",
      "• Merekayasa balik, mendekompilasi, atau membongkar bagian mana pun dari platform.",
      "• Menyebarkan virus, malware, atau kode berbahaya lainnya.",
    ],
  },
  {
    title: "7. Batasan Tanggung Jawab",
    content: [
      "RuangAman menyediakan layanan \"sebagaimana adanya\" tanpa jaminan apa pun, baik tersurat maupun tersirat. Secara khusus:",
      "• Kami tidak menjamin bahwa layanan akan selalu tersedia tanpa gangguan.",
      "• Kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan platform.",
      "• Dukungan klinis yang disediakan bersifat umum dan tidak menggantikan konsultasi profesional secara langsung.",
      "• Kami menyarankan Anda untuk menghubungi layanan darurat (119) jika berada dalam bahaya langsung.",
    ],
  },
  {
    title: "8. Hak Kekayaan Intelektual",
    content: [
      "Semua konten, desain, logo, dan materi lain yang terdapat di platform RuangAman dilindungi oleh hak cipta dan hak kekayaan intelektual lainnya.",
      "• Anda tidak diperkenankan menyalin, memodifikasi, atau mendistribusikan materi platform tanpa izin tertulis.",
      "• Nama \"RuangAman\" dan logo terkait merupakan merek dagang terdaftar.",
    ],
  },
  {
    title: "9. Perubahan Ketentuan",
    content: [
      "RuangAman berhak untuk memperbarui atau mengubah ketentuan layanan ini kapan saja. Perubahan material akan diberitahukan melalui email atau pemberitahuan di platform setidaknya 30 hari sebelum berlaku efektif.",
      "Penggunaan platform secara berkelanjutan setelah perubahan ketentuan dianggap sebagai penerimaan atas ketentuan yang diperbarui.",
    ],
  },
  {
    title: "10. Hukum yang Berlaku",
    content: [
      "Ketentuan layanan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. Segala perselisihan yang timbul dari atau terkait dengan ketentuan ini akan diselesaikan melalui:",
      "• Mediasi sebagai langkah pertama.",
      "• Arbitrase sesuai dengan peraturan Badan Arbitrase Nasional Indonesia (BANI) jika mediasi tidak berhasil.",
      "• Pengadilan Negeri Jakarta Selatan sebagai yurisdiksi terakhir.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PageTransition>
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            Terakhir diperbarui: 1 Januari 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-foreground">
            Ketentuan <span className="text-primary">Layanan.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            Harap baca ketentuan layanan ini dengan saksama sebelum menggunakan platform RuangAman. Ketentuan ini mengatur hak dan kewajiban Anda sebagai pengguna.
          </p>
        </motion.div>

        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-card rounded-[2rem] p-8 md:p-10 border border-border shadow-sm"
            >
              <h2 className="text-2xl font-bold mb-6 text-foreground">{section.title}</h2>
              <div className="space-y-4">
                {section.content.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className="text-muted-foreground leading-relaxed text-base"
                    dangerouslySetInnerHTML={{
                      __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>'),
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
