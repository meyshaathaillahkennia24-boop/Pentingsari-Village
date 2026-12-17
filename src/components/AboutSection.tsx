export function AboutSection() {
  return (
    <section id="tentang" className="border-b border-[#DDD6C7] bg-[#F7F4EE]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
              01. Mengenal Dewi Peri
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Lebih dari Sekadar Wisata, Sebuah Pengalaman Hidup Bersama.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="max-w-[68ch] text-base leading-[1.75] text-[#292524] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#1B4332]">
              Desa Wisata Pentingsari—yang akrab dikenal dengan sebutan Dewi Peri—berada di kawasan hijau Dusun Pentingsari, Desa Umbulharjo, Kecamatan Cangkringan, Sleman. Dikelilingi udara sejuk lereng Gunung Merapi serta aliran Sungai Kuning, dusun ini mengembangkan wisata berbasis masyarakat yang menjaga kelestarian alam dan tradisi Jawa.
            </p>

            <p className="max-w-[68ch] text-base leading-[1.75] text-[#44403C]">
              Alih-alih membangun resor modern yang memisahkan tamu dari penduduk, warga Pentingsari membuka pintu rumah mereka sendiri. Pengunjung diajak memahami cara masyarakat merawat sumber daya alam, mengolah hasil bumi, melestarikan kesenian tradisi, dan memaknai nilai gotong royong sehari-hari.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-[#DDD6C7] pt-6 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Pariwisata Berkelanjutan
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Manfaat ekonomi langsung berputar di tengah warga sekaligus menjaga kelestarian ekologi desa.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Kearifan Lereng Merapi
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Menyelami ketangguhan masyarakat dalam merawat tanah vulkanik, mata air, dan budaya guyub.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Interaksi Live-In Autentik
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Belajar langsung dari petani, perajin batik, pemusik gamelan, dan keluarga tuan rumah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
