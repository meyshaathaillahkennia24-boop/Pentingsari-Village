import { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, Sparkles, ArrowRight, X } from 'lucide-react';
import {
  ACTIVITIES,
  VISITOR_PROFILES,
  type VisitDurationId,
  type VisitorProfileId,
} from '../data/pentingsariData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ItineraryAndGuideSectionProps {
  selectedActivityIds: string[];
  onRemoveActivity: (id: string) => void;
  externalPrompt: { id: number; text: string } | null;
}

const DURATIONS: { id: VisitDurationId; label: string }[] = [
  { id: 'setengah_hari', label: 'Half Day' },
  { id: 'sehari_penuh', label: 'Full Day' },
  { id: 'live_in_2h1m', label: '2D1N Live-In' },
];

const QUICK_STARTERS = [
  'What highlights do Grade 8 students experience during live-in at Pentingsari?',
  'What is it like staying in a villager homestay with a host family?',
  'Which activities are best suited for school groups or families?',
  'How can we check the latest package rates and book dates?',
];

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Welcome (Sugeng rawuh) to Pentingsari Tourism Village (Dewi Peri). I am your official virtual tour guide assistant. Feel free to ask about nature activities, Javanese culture, janur weaving, rice planting, Merapi Coffee MSME, villager homestay live-ins, or request an itinerary recommendation tailored to your group.',
};

export function ItineraryAndGuideSection({
  selectedActivityIds,
  onRemoveActivity,
  externalPrompt,
}: ItineraryAndGuideSectionProps) {
  const [profileId, setProfileId] = useState<VisitorProfileId>('sekolah');
  const [durationId, setDurationId] = useState<VisitDurationId>('live_in_2h1m');

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastHandledPromptId = useRef<number | null>(null);

  const activeProfile =
    VISITOR_PROFILES.find((p) => p.id === profileId) || VISITOR_PROFILES[0];
  const activeItinerary = activeProfile.itineraries[durationId];
  const selectedActivities = ACTIVITIES.filter((a) =>
    selectedActivityIds.includes(a.id)
  );

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessageToGuide = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue('');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const apiMessages = updatedMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          visitorProfile: activeProfile.label,
          duration: DURATIONS.find((d) => d.id === durationId)?.label,
          selectedActivities: selectedActivities.map((a) => a.title),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            'Sorry, there was an issue contacting the virtual guide. Please try again.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch {
      setErrorMsg(
        'Connection to the virtual guide server was lost. Please check your network and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (
      externalPrompt &&
      externalPrompt.id !== lastHandledPromptId.current
    ) {
      lastHandledPromptId.current = externalPrompt.id;
      void sendMessageToGuide(externalPrompt.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  const handleConsultPlan = () => {
    const durationLabel = DURATIONS.find((d) => d.id === durationId)?.label;
    const markedList =
      selectedActivities.length > 0
        ? ` I have also bookmarked these activities: ${selectedActivities
            .map((a) => a.title)
            .join(', ')}.`
        : '';

    const prompt = `Hello, I am planning a visit under the ${activeProfile.label} profile for a ${durationLabel} duration.${markedList} Could you suggest a comfortable activity flow, preparation tips, and important etiquette to keep in mind at Pentingsari Tourism Village?`;
    void sendMessageToGuide(prompt);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_GREETING]);
    setErrorMsg(null);
  };

  return (
    <section id="rencana" className="border-b border-[#DDD6C7] bg-[#EFEAE0]/50">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#8C4A27]">
            04. Visit Planner &amp; Virtual Tour Guide
          </p>
          <h2
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Customize Your Visit Plan &amp; Ask Our Official Guide.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#44403C]">
            Choose your visitor profile and trip duration to preview a sample activity flow, then consult directly with the official Dewi Peri virtual tour guide assistant.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Interactive Visitor Profile & Itinerary Builder */}
          <div className="lg:col-span-5 space-y-6 rounded-lg border border-[#DDD6C7] bg-[#F7F4EE] p-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Activity Recommendation Builder
              </h3>
              <p className="mt-1 text-xs text-[#57534E]">
                Recommendations adapt to your group profile and available time.
              </p>
            </div>

            {/* Profile selector */}
            <div>
              <span className="block text-xs font-medium text-[#44403C]">
                1. Select Visitor Profile
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {VISITOR_PROFILES.map((profile) => {
                  const isActive = profile.id === profileId;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setProfileId(profile.id)}
                      className={`min-h-[40px] rounded-md px-3 py-2 text-left text-xs font-medium whitespace-nowrap truncate transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                        isActive
                          ? 'bg-[#1B4332] text-[#F7F4EE]'
                          : 'border border-[#DDD6C7] bg-white text-[#1C1917] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                {activeProfile.shortDesc}
              </p>
            </div>

            {/* Duration selector */}
            <div>
              <span className="block text-xs font-medium text-[#44403C]">
                2. Estimated Visit Duration
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {DURATIONS.map((d) => {
                  const isActive = d.id === durationId;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDurationId(d.id)}
                      className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                        isActive
                          ? 'bg-[#8C4A27] text-[#F7F4EE]'
                          : 'border border-[#DDD6C7] bg-white text-[#44403C] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recommended flow output */}
            <div className="border-t border-[#DDD6C7] pt-5">
              <p className="text-xs font-medium text-[#8C4A27]">
                Sample Flow: {activeItinerary.title}
              </p>
              <ol className="mt-3 space-y-3.5">
                {activeItinerary.flow.map((step, index) => (
                  <li key={index} className="border-b border-[#EAE3D5] pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-medium text-[#57534E] shrink-0">
                        {step.timeLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#A8A29E]">·</span>
                      <span className="text-sm font-semibold text-[#1C1917]">
                        {step.activity}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* User-selected activities from section 02 */}
            {selectedActivities.length > 0 && (
              <div className="border-t border-[#DDD6C7] pt-4">
                <p className="text-xs font-medium text-[#44403C]">
                  Your Bookmarked Activities ({selectedActivities.length}):
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selectedActivities.map((act) => (
                    <li
                      key={act.id}
                      className="flex items-center justify-between gap-2 text-xs text-[#1C1917] bg-white border border-[#EAE3D5] rounded px-3 py-2"
                    >
                      <span className="truncate">{act.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveActivity(act.id)}
                        aria-label={`Remove ${act.title} from plan`}
                        className="text-[#57534E] hover:text-[#1C1917] p-1 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={handleConsultPlan}
              disabled={isLoading}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors duration-150 hover:bg-[#143325] disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <span>Consult Guide About This Plan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right Column: Official Virtual Tour Guide Chat */}
          <div
            id="pemandu-virtual"
            className="lg:col-span-7 flex flex-col rounded-lg border border-[#DDD6C7] bg-white overflow-hidden"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#DDD6C7] bg-[#F7F4EE] px-6 py-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Official Virtual Tour Guide (Dewi Peri)
                </h3>
                <p className="text-xs text-[#57534E]">
                  Information on nature, culture, agriculture, education &amp; Pentingsari live-in
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetChat}
                title="Start a new conversation"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#DDD6C7] bg-white px-3 py-1.5 text-xs font-medium text-[#44403C] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Chat Messages Scroll Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 space-y-4 overflow-y-auto p-6 min-h-[360px] max-h-[480px] bg-[#FCFBF8]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <span className="mb-1 text-[11px] font-medium text-[#57534E]">
                      {isUser ? 'You' : 'Dewi Peri Guide'}
                    </span>
                    <div
                      className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'bg-[#1B4332] text-[#F7F4EE]'
                          : 'border border-[#E5DEC9] bg-[#F7F4EE] text-[#1C1917]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex flex-col items-start">
                  <span className="mb-1 text-[11px] font-medium text-[#57534E]">
                    Dewi Peri Guide
                  </span>
                  <div className="rounded-lg border border-[#E5DEC9] bg-[#F7F4EE] px-4 py-3 text-sm text-[#57534E]">
                    Preparing information for you...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs leading-relaxed text-[#991B1B]"
                >
                  {errorMsg}
                </div>
              )}
            </div>

            {/* Quick Starter Questions */}
            <div className="border-t border-[#EAE3D5] bg-[#F7F4EE]/70 px-6 py-3">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-[#57534E]">
                <Sparkles className="h-3 w-3 text-[#8C4A27]" aria-hidden="true" />
                <span>Frequently asked questions:</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_STARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendMessageToGuide(q)}
                    className="rounded border border-[#DDD6C7] bg-white px-2.5 py-1.5 text-left text-xs text-[#292524] transition-colors hover:border-[#1B4332] hover:bg-[#EFEAE0] disabled:opacity-50 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessageToGuide(inputValue);
              }}
              className="flex items-center gap-3 border-t border-[#DDD6C7] bg-white px-6 py-4"
            >
              <label htmlFor="guide-input" className="sr-only">
                Write a question for the Pentingsari tour guide
              </label>
              <input
                ref={inputRef}
                id="guide-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about activities, homestays, or request recommendations..."
                disabled={isLoading}
                className="min-h-[44px] flex-1 rounded-md border border-[#C7BFA9] bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B4332] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-[#143325] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Send</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="border-t border-[#EAE3D5] bg-[#F7F4EE] px-6 py-2.5 text-[11px] text-[#57534E]">
              For the latest package rates, date availability, and official bookings, please confirm via{' '}
              <a
                href="https://desawisatapentingsari.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B4332] underline underline-offset-2"
              >
                desawisatapentingsari.com
              </a>{' '}
              or contact the Pentingsari Tourism Village management directly.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
