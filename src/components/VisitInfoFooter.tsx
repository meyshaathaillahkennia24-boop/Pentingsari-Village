export function VisitInfoFooter() {
  return (
    <>
      <section id="kunjungan" className="border-b border-[#DDD6C7] bg-[#F7F4EE]">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
                05. Location &amp; Official Reservations
              </p>
              <h2
                className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                Planning Your Trip to Pentingsari Hamlet.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                Pentingsari Tourism Village sits in the cool foothills of Mount Merapi and is easily accessible from Yogyakarta city center or Yogyakarta International Airport (YIA) via Jalan Kaliurang heading north.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-t border-[#DDD6C7] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Official Tourism Village Address
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                  Pentingsari Hamlet, Umbulharjo Village, Cangkringan District, Sleman Regency, Special Region of Yogyakarta.
                </p>
                <p className="mt-3 text-xs text-[#57534E]">
                  Approximately 45–60 minutes by car from central Yogyakarta toward Kaliurang / Cangkringan.
                </p>
              </div>

              <div className="border-t border-[#DDD6C7] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Packages, Rates &amp; Schedule Confirmation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                  Because package rates, homestay availability, and facilitator schedules are subject to change, please confirm details directly with the official village management.
                </p>
                <a
                  href="https://desawisatapentingsari.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#1B4332] px-4 py-2 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#F7F4EE]"
                >
                  Visit desawisatapentingsari.com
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
              Cul.Ex Activities · Sekolah Global Mandiri Jakarta
            </p>
            <p className="mt-0.5 text-xs text-[#57534E]">
              Pentingsari Tourism Village (Dewi Peri) · Sustainable Tourism on Mount Merapi’s Slopes · Sleman, Yogyakarta
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
            <a href="#tentang" className="hover:text-[#1C1917]">About</a>
            <a href="#aktivitas" className="hover:text-[#1C1917]">Activities</a>
            <a href="#live-in" className="hover:text-[#1C1917]">Live-In</a>
            <a href="#rencana" className="hover:text-[#1C1917]">Virtual Guide</a>
          </div>
        </div>
      </footer>
    </>
  );
}
