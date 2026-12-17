export function VisitInfoFooter() {
  return (
    <>
      <section id="kunjungan" className="border-b border-[#DDD6C7] bg-[#F7F4EE]">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
                05. Panduan Lokasi &amp; Reservasi Resmi
              </p>
              <h2
                className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                Merencanakan Perjalanan ke Dusun Pentingsari.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                Desa Wisata Pentingsari terletak di kawasan sejuk lereng Gunung Merapi dan mudah dijangkau dari pusat Kota Yogyakarta maupun Bandara YIA melalui jalur Jalan Kaliurang ke arah utara.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-t border-[#DDD6C7] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Alamat Resmi Desa Wisata
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                  Dusun Pentingsari, Desa Umbulharjo, Kecamatan Cangkringan, Kabupaten Sleman, Daerah Istimewa Yogyakarta.
                </p>
                <p className="mt-3 text-xs text-[#57534E]">
                  Waktu tempuh berkisar 45–60 menit berkendara dari pusat Kota Yogyakarta menuju arah Kaliurang / Cangkringan.
                </p>
              </div>

              <div className="border-t border-[#DDD6C7] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Konfirmasi Paket, Tarif &amp; Jadwal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                  Karena tarif paket kegiatan, kapasitas homestay, dan jadwal pendampingan dapat berubah sewaktu-waktu, pastikan Anda melakukan konfirmasi langsung ke pengelola resmi.
                </p>
                <a
                  href="https://desawisatapentingsari.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#1B4332] px-4 py-2 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#F7F4EE]"
                >
                  Kunjungi desawisatapentingsari.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#EFEAE0] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-semibold text-[#1C1917]">
              Kegiatan Cul.Ex Sekolah Global Mandiri Jakarta
            </p>
            <p className="mt-0.5 text-xs text-[#57534E]">
              Desa Wisata Pentingsari (Dewi Peri) · Pariwisata Berkelanjutan Lereng Gunung Merapi · Sleman, Yogyakarta
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
            <a href="#tentang" className="hover:text-[#1C1917]">Tentang</a>
            <a href="#aktivitas" className="hover:text-[#1C1917]">Aktivitas</a>
            <a href="#live-in" className="hover:text-[#1C1917]">Live-In</a>
            <a href="#rencana" className="hover:text-[#1C1917]">Pemandu Virtual</a>
          </div>
        </div>
      </footer>
    </>
  );
}
