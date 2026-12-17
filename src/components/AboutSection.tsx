export function AboutSection() {
  return (
    <section id="tentang" className="border-b border-[#DDD6C7] bg-[#F7F4EE]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
              01. About Dewi Peri
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              More Than Sightseeing — A Shared Way of Life.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="max-w-[68ch] text-base leading-[1.75] text-[#292524] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#1B4332]">
              Pentingsari Tourism Village—affectionately known as Dewi Peri—is located in the lush green Pentingsari Hamlet of Umbulharjo Village, Cangkringan, Sleman. Surrounded by the cool air of Mount Merapi’s slopes and the flow of the Kuning River, the community has cultivated a village-led tourism model that preserves both nature and Javanese heritage.
            </p>

            <p className="max-w-[68ch] text-base leading-[1.75] text-[#44403C]">
              Rather than building isolated resorts that separate guests from locals, Pentingsari residents open the doors of their own homes. Visitors are invited to learn how the community cares for natural springs and soil, processes local harvests, keeps traditional arts alive, and practices everyday mutual cooperation (gotong royong).
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-[#DDD6C7] pt-6 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Sustainable Tourism
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Economic benefits circulate directly within the village while safeguarding local ecology.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Mount Merapi Local Wisdom
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Experience the resilience of villagers caring for volcanic soil, fresh springs, and communal harmony.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Authentic Live-In Connection
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  Learn firsthand from local farmers, batik and janur artisans, gamelan musicians, and host families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
