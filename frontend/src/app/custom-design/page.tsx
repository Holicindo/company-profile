import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Ruler, Layers, Cpu, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Custom Design Unit | Holicindo',
  description: 'Layanan pembuatan showcase, chiller, dan peralatan pendingin komersial custom sesuai ukuran dan desain outlet Anda.',
};

export default function CustomDesignPage() {
  const steps = [
    { num: '01', title: 'Konsultasi & Pengukuran', desc: 'Diskusikan kebutuhan kapasitas, suhu, dan ukuran ruang outlet Anda bersama tim kami.' },
    { num: '02', title: '3D Technical Drawing', desc: 'Kami buatkan gambar teknik & visualisasi 3D untuk memastikan desain sesuai ekspektasi.' },
    { num: '03', title: 'Fabrikasi Presisi', desc: 'Unit diproduksi menggunakan material komersial grade (SUS304, kaca tempered, LED).' },
    { num: '04', title: 'Pengiriman & Instalasi', desc: 'Pengiriman aman dan instalasi langsung di lokasi oleh teknisi berpengalaman.' },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="bg-dark-metallic text-white py-14 sm:py-24 border-b border-gold-subtle">
        <div className="container-wide">
          <Link href="/products" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-300 hover:text-white mb-6">
            <ArrowLeft size={14} /> Kembali ke Produk
          </Link>
          <p className="text-[#F5D778] text-xs font-black uppercase tracking-[0.25em] mb-3">CUSTOM DESIGN</p>
          <h1 className="text-3xl sm:text-5xl font-light tracking-tight max-w-3xl mb-4">
            Custom Design Unit Sesuai Kebutuhan Bisnis Anda
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl leading-relaxed mb-8">
            Dari cake showcase lengkung, gelato display, hingga undercounter chiller dan bar station — kami merancang unit pendingin komersial yang menyatu sempurna dengan konsep interior dan alur kerja dapur Anda.
          </p>
          <a
            href="https://wa.me/6281111825718?text=Halo%20Holicindo%2C%20saya%20ingin%20konsultasi%20pembuatan%20Custom%20Design%20Unit."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 text-xs font-bold uppercase tracking-widest rounded-xl sm:rounded-none hover:bg-neutral-100 transition-colors"
          >
            Konsultasi Custom Design <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div className="container-wide py-12 sm:py-20">
        <h2 className="text-xl sm:text-3xl font-bold text-[#2C1810] mb-8">Alur Pembuatan Custom Unit</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((s) => (
            <div key={s.num} className="bg-[#FAF9F6] border border-neutral-200 rounded-2xl p-6">
              <span className="text-xs font-black text-[#C9A84C] tracking-[0.2em] block mb-2">{s.num}</span>
              <h3 className="text-base font-bold text-neutral-900 mb-2">{s.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
