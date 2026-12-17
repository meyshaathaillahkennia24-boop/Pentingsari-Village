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
                  fallbackTitle="Pentingsari Villager Homestay"
                />
              </div>
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#57534E]">
                {HOMESTAY_MEDIA.caption}
              </figcaption>
            </figure>

            <blockquote className="mt-8 border-y border-[#DDD6C7] py-6">
              <p className="font-serif text-xl italic leading-relaxed text-[#1C1917]">
                “In Pentingsari, local homes become shared classrooms—where guests leave with lasting family warmth and deeper respect for nature.”
              </p>
            </blockquote>
          </div>

          {/* Right Column: Live-In Narrative & Definition List */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
              03. Live-In &amp; Homestay Experience
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Living With Locals, Embracing Village Rhythm.
            </h2>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#44403C]">
              One of the most memorable highlights of visiting Pentingsari Tourism Village—especially for school batches such as Grade 8 Cul.Ex trips and university groups—is the <em>live-in</em> program. Participants are placed in small groups to stay directly inside resident homes (<em>induk semang</em>), chatting on the veranda away from screens, sharing warm home-cooked meals, and experiencing genuine village hospitality before saying farewell.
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
