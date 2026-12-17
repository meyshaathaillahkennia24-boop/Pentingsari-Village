import { HOMESTAY_MEDIA, LIVE_IN_PILLARS } from '../data/pentingsariData';
import { EditorialImage } from './EditorialImage';

export function LiveInSection() {
  return (
    <section id="live-in" className="border-b border-[#DDD6C7] bg-[#F7F4EE]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Homestay Photography + Pull Quote */}
          <div className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-lg border border-[#DDD6C7]">
                <EditorialImage
                  src={HOMESTAY_MEDIA.image}
                  alt={HOMESTAY_MEDIA.alt}
                  aspectClass="aspect-[4/3]"
                  fallbackTitle="Homestay Warga Desa Pentingsari"
                />
              </div>
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#57534E]">
                {HOMESTAY_MEDIA.caption}
              </figcaption>
            </figure>

            <blockquote className="mt-8 border-y border-[#DDD6C7] py-6">
              <p className="font-serif text-xl italic leading-relaxed text-[#1C1917]">
                “Di Pentingsari, rumah warga adalah ruang belajar bersama—tempat tamu pulang membawa cerita kekeluargaan dan rasa hormat pada alam.”
              </p>
            </blockquote>
          </div>

          {/* Right Column: Live-In Narrative & Definition List */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
              03. Pengalaman Live-In & Homestay
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Tinggal Bersama Warga, Mengikuti Ritme Desa.
            </h2>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#44403C]">
              Salah satu momen paling berkesan saat berkunjung ke Desa Wisata Pentingsari—terutama bagi rombongan pelajar seperti angkatan kelas 8 SMP maupun mahasiswa—adalah program <em>live-in</em>. Peserta dibagi menjadi kelompok kecil untuk menginap langsung di rumah-rumah warga (induk semang), mengobrol di beranda tanpa sibuk dengan gawai, makan masakan rumahan hangat, hingga merasakan kehangatan keluarga desa sebelum berpamitan pulang.
            </p>

            <dl className="mt-8 divide-y divide-[#DDD6C7] border-y border-[#DDD6C7]">
              {LIVE_IN_PILLARS.map((pillar) => (
                <div key={pillar.label} className="py-5">
                  <dt className="font-serif text-lg font-semibold text-[#1C1917]">
                    {pillar.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
