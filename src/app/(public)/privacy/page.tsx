"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Informasi yang Kami Kumpulkan",
    content: [
      "Kami mengumpulkan informasi yang Anda berikan secara sukarela saat menggunakan layanan kami, termasuk namun tidak terbatas pada:",
      "• **Data Identitas**: Nama, alamat email, dan informasi kontak lainnya yang Anda berikan saat mendaftar atau mengirim laporan (kecuali Anda memilih untuk melaporkan secara anonim).",
      "• **Data Laporan**: Deskripsi insiden, tangkapan layar, bukti digital, dan informasi terkait platform tempat terjadinya insiden.",
      "• **Data Penggunaan**: Informasi tentang bagaimana Anda menggunakan platform kami, termasuk halaman yang dikunjungi, waktu akses, dan interaksi dengan fitur.",
      "• **Data Teknis**: Alamat IP, jenis perangkat, sistem operasi, dan informasi browser yang dikumpulkan secara otomatis.",
    ],
  },
  {
    title: "2. Bagaimana Kami Menggunakan Informasi Anda",
    content: [
      "Informasi yang kami kumpulkan digunakan untuk:",
      "• Memproses dan menindaklanjuti laporan cyberbullying yang Anda kirimkan.",
      "• Menyediakan dukungan klinis dan menghubungkan Anda dengan profesional kesehatan mental.",
      "• Meningkatkan kualitas layanan dan pengalaman pengguna platform.",
      "• Menghasilkan statistik agregat dan anonim untuk keperluan riset anti-cyberbullying.",
      "• Memenuhi kewajiban hukum dan peraturan yang berlaku.",
      "• Mengirimkan pembaruan status laporan dan informasi layanan yang relevan.",
    ],
  },
  {
    title: "3. Keamanan Data",
    content: [
      "Keamanan data Anda adalah prioritas utama kami. Kami menerapkan langkah-langkah keamanan berikut:",
      "• **Enkripsi End-to-End**: Semua data sensitif dienkripsi selama transmisi dan penyimpanan menggunakan standar enkripsi AES-256.",
      "• **Kontrol Akses Ketat**: Hanya personel yang berwenang yang memiliki akses ke data pengguna, dengan autentikasi multi-faktor.",
      "• **Audit Keamanan Berkala**: Kami melakukan audit keamanan secara rutin untuk mengidentifikasi dan mengatasi potensi kerentanan.",
      "• **Kepatuhan Standar**: Platform kami dirancang sesuai dengan prinsip-prinsip privasi HIPAA dan standar perlindungan data internasional.",
    ],
  },
  {
    title: "4. Berbagi Data dengan Pihak Ketiga",
    content: [
      "Kami TIDAK menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran. Data Anda hanya dapat dibagikan dalam kondisi berikut:",
      "• **Dengan Persetujuan Anda**: Saat Anda secara eksplisit memberikan izin tertulis.",
      "• **Kewajiban Hukum**: Jika diwajibkan oleh perintah pengadilan atau peraturan perundang-undangan yang berlaku.",
      "• **Perlindungan Keselamatan**: Dalam situasi darurat di mana keselamatan individu terancam.",
      "• **Penyedia Layanan**: Kepada mitra tepercaya yang membantu kami dalam pengoperasian platform, dengan kontrak kerahasiaan yang ketat.",
    ],
  },
  {
    title: "5. Anonimitas",
    content: [
      "Kami memahami pentingnya anonimitas bagi korban cyberbullying. Fitur anonimitas kami menjamin:",
      "• Anda dapat mengirim laporan tanpa memberikan identitas apa pun.",
      "• Laporan anonim diproses dengan standar keamanan yang sama seperti laporan teridentifikasi.",
      "• Tim moderasi tidak memiliki akses ke identitas pelapor anonim.",
      "• Jejak digital Anda diminimalkan sesuai dengan praktik terbaik privasi.",
    ],
  },
  {
    title: "6. Hak-Hak Anda",
    content: [
      "Sebagai pengguna platform, Anda memiliki hak untuk:",
      "• **Mengakses**: Meminta salinan data pribadi yang kami simpan tentang Anda.",
      "• **Memperbaiki**: Memperbarui atau mengoreksi informasi pribadi yang tidak akurat.",
      "• **Menghapus**: Meminta penghapusan data pribadi Anda dari sistem kami (sesuai kebijakan retensi).",
      "• **Membatasi**: Membatasi cara kami memproses data pribadi Anda.",
      "• **Menarik Persetujuan**: Menarik kembali persetujuan yang sebelumnya telah Anda berikan kapan saja.",
    ],
  },
  {
    title: "7. Cookie dan Teknologi Pelacakan",
    content: [
      "Platform kami menggunakan cookie minimal yang diperlukan untuk:",
      "• Menyimpan preferensi tema tampilan Anda (mode terang/gelap).",
      "• Menjaga sesi login Anda tetap aktif.",
      "• Menganalisis pola penggunaan secara anonim untuk meningkatkan layanan.",
      "Kami tidak menggunakan cookie pelacakan iklan dari pihak ketiga.",
    ],
  },
  {
    title: "8. Pembaruan Kebijakan",
    content: [
      "Kebijakan privasi ini dapat diperbarui dari waktu ke waktu. Setiap perubahan material akan diberitahukan melalui email atau pemberitahuan di platform. Tanggal revisi terakhir akan selalu ditampilkan di bagian atas halaman ini.",
      "Dengan terus menggunakan platform RuangAman setelah perubahan kebijakan, Anda dianggap telah menyetujui kebijakan yang diperbarui.",
    ],
  },
  {
    title: "9. Hubungi Kami",
    content: [
      "Jika Anda memiliki pertanyaan atau kekhawatiran tentang kebijakan privasi ini, silakan hubungi:",
      "• **Email**: privasi@ruangaman.id",
      "• **Alamat**: Jl. Keamanan Digital No. 1, Jakarta Selatan, Indonesia 12345",
      "• **Telepon**: (021) 555-0199",
    ],
  },
];

export default function PrivacyPage() {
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
            Kebijakan <span className="text-primary">Privasi.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            Kami menghargai privasi Anda. Kebijakan ini menjelaskan bagaimana RuangAman mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda.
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
