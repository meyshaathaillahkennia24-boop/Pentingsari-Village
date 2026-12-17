import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { LiveInSection } from './components/LiveInSection';
import { ItineraryAndGuideSection } from './components/ItineraryAndGuideSection';
import { VisitInfoFooter } from './components/VisitInfoFooter';
import { type ActivityItem } from './data/pentingsariData';

export default function App() {
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([
    'bajak-sawah',
    'membatik-janur',
  ]);
  const [externalPrompt, setExternalPrompt] = useState<{
    id: number;
    text: string;
  } | null>(null);

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleActivity = (id: string) => {
    setSelectedActivityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAskAboutActivity = (activity: ActivityItem) => {
    setExternalPrompt({
      id: Date.now(),
      text: `Could you tell me more about the "${activity.title}" activity at Pentingsari Tourism Village? What will participants do, and who is it best suited for?`,
    });
    scrollToElement('pemandu-virtual');
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917]">
      <Navbar onOpenGuide={() => scrollToElement('pemandu-virtual')} />

      <main>
        <HeroSection
          onExploreActivities={() => scrollToElement('aktivitas')}
          onPlanVisit={() => scrollToElement('rencana')}
        />

        <AboutSection />

        <ActivitiesSection
          selectedActivityIds={selectedActivityIds}
          onToggleActivity={handleToggleActivity}
          onAskAboutActivity={handleAskAboutActivity}
        />

        <LiveInSection />

        <ItineraryAndGuideSection
          selectedActivityIds={selectedActivityIds}
          onRemoveActivity={(id) =>
            setSelectedActivityIds((prev) => prev.filter((item) => item !== id))
          }
          externalPrompt={externalPrompt}
        />
      </main>

      <VisitInfoFooter />
    </div>
  );
}
