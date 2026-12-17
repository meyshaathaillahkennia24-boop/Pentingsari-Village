import { useState } from 'react';
import { Check, Plus, MessageSquare } from 'lucide-react';
import {
  ACTIVITIES,
  type ActivityCategory,
  type ActivityItem,
} from '../data/pentingsariData';
import { EditorialImage } from './EditorialImage';

interface ActivitiesSectionProps {
  selectedActivityIds: string[];
  onToggleActivity: (id: string) => void;
  onAskAboutActivity: (activity: ActivityItem) => void;
}

const CATEGORIES: ActivityCategory[] = [
  'Semua',
  'Alam & Lingkungan',
  'Budaya & Tradisi',
  'Pertanian & Kuliner',
  'Edukasi & Outbound',
];

export function ActivitiesSection({
  selectedActivityIds,
  onToggleActivity,
  onAskAboutActivity,
}: ActivitiesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>('Semua');

  const filteredActivities =
    activeCategory === 'Semua'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeCategory);

  return (
    <section id="aktivitas" className="border-b border-[#DDD6C7] bg-[#EFEAE0]/50">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
              02. Ragam Kegiatan Pengunjung
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Apa yang Kita Lakukan di Desa Pentingsari?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#44403C]">
              Pilih kategori di bawah ini untuk melihat aktivitas wisata alam, budaya, pertanian, hingga edukasi. Anda juga dapat menandai kegiatan untuk dimasukkan ke rencana kunjungan pribadi.
            </p>
          </div>

          <p className="text-xs font-mono tabular-nums text-[#57534E] shrink-0">
            Menampilkan {filteredActivities.length} dari {ACTIVITIES.length} kegiatan
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori aktivitas"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#DDD6C7] pb-6"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                  isActive
                    ? 'bg-[#1B4332] text-[#F7F4EE]'
                    : 'bg-[#F7F4EE] text-[#44403C] border border-[#DDD6C7] hover:bg-[#E7E0D2] hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Activities Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredActivities.map((item) => {
            const isSelected = selectedActivityIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-[#DDD6C7] bg-[#F7F4EE] overflow-hidden"
              >
                <div>
                  {item.image && (
                    <figure className="border-b border-[#DDD6C7]">
                      <EditorialImage
                        src={item.image}
                        alt={item.imageCaption || item.title}
                        aspectClass="aspect-[4/3]"
                        fallbackTitle={item.title}
                      />
                    </figure>
                  )}

                  <div className="p-6">
                    {/* Clean unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
                      <span className="font-medium text-[#8C4A27]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.durationHint}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#1C1917]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#57534E]">
                      Cocok untuk: {item.audience}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#EAE3D5] pt-4 text-sm leading-relaxed text-[#292524]">
                      {item.whatYouDo.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C4A27]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center justify-between gap-3 border-t border-[#EAE3D5] bg-[#EFEAE0]/40 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onToggleActivity(item.id)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      isSelected
                        ? 'bg-[#1B4332] text-[#F7F4EE]'
                        : 'border border-[#C7BFA9] bg-[#F7F4EE] text-[#1C1917] hover:bg-[#E7E0D2]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Masuk Rencana</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tambah ke Rencana</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onAskAboutActivity(item)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#1B4332] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tanya Pemandu</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
