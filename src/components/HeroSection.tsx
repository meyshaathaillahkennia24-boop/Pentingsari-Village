import { ArrowDownRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/pentingsariData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExploreActivities: () => void;
  onPlanVisit: () => void;
}

export function HeroSection({ onExploreActivities, onPlanVisit }: HeroSectionProps) {
  return (
    <section id="beranda" className="border-b border-[#DDD6C7]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Lead Copy */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#57534E]">
                Pentingsari Hamlet · Umbulharjo · Cangkringan · Sleman, Yogyakarta
              </p>

              <h1
                className="mt-4 font-serif font-semibold tracking-tight text-[#1C1917] leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                Cul.Ex Activities at Pentingsari Village
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#44403C] max-w-[54ch]">
                At Pentingsari Tourism Village (Dewi Peri), visitors do more than simply admire the scenery. You are invited to step into the rice paddies, craft janur and batik in the pavilion, play gamelan music, and live alongside local host families under a sustainable community tourism model.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreActivities}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1B4332] px-5 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors duration-150 hover:bg-[#143325] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Explore Activities</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onPlanVisit}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#C7BFA9] bg-transparent px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:bg-[#EFEAE0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Plan Your Visit
              </button>
            </div>
          </div>

          {/* Dominant 16:9 Focal Visual */}
          <div className="lg:col-span-7 flex flex-col">
            <figure className="flex h-full flex-col">
              <div className="flex-1 overflow-hidden rounded-lg border border-[#DDD6C7]">
                <EditorialImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  aspectClass="aspect-[16/9] lg:h-full"
                  fallbackTitle="Pentingsari Tourism Village Landscape"
                />
              </div>
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#57534E]">
                {HERO_MEDIA.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Operational Utility Strip (full-width row below split) */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#DDD6C7] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Location</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917]">
              Umbulharjo, Cangkringan, Sleman
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E]">Core Concept</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917]">
              Sustainable Tourism &amp; Live-In
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E]">Visitor Profiles</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917]">
              Families, Schools/Campuses, Benchmarking, Communities
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E]">Packages &amp; Schedule Confirmation</p>
            <p className="mt-1 text-sm font-medium text-[#1B4332]">
              <a
                href="https://desawisatapentingsari.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#143325]"
              >
                desawisatapentingsari.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
