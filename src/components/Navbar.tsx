import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenGuide: () => void;
}

export function Navbar({ onOpenGuide }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#tentang', label: 'About' },
    { href: '#aktivitas', label: 'Activities' },
    { href: '#live-in', label: 'Live-In' },
    { href: '#rencana', label: 'Planner' },
    { href: '#kunjungan', label: 'Visit Info' },
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD6C7] bg-[#F7F4EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          className="font-serif text-base lg:text-lg font-semibold tracking-tight text-[#1C1917] whitespace-nowrap truncate max-w-[230px] sm:max-w-[360px] lg:max-w-none shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
        >
          Cul.Ex Activities · Sekolah Global Mandiri Jakarta
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors duration-150 hover:text-[#1C1917] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGuide}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1B4332] px-4 py-2 text-sm font-medium text-[#F7F4EE] transition-colors duration-150 hover:bg-[#143325] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Ask the Guide
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#DDD6C7] text-[#1C1917] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DDD6C7] bg-[#F7F4EE] px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="min-h-[44px] flex items-center text-base font-medium text-[#1C1917] border-b border-[#EAE3D5] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenGuide();
              }}
              className="mt-2 min-h-[44px] w-full rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#F7F4EE] cursor-pointer"
            >
              Ask Virtual Guide
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
