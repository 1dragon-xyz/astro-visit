import React, { useState, useEffect } from 'react';
import { Menu, X, User, Sparkles, Compass, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenReservation, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'The Domes & Suites', href: '#domes-collection', id: 'domes' },
    { label: 'Sky Observatories', href: '#astronomy-experience', id: 'observatories' },
    { label: 'Stargazing Calendar', href: '#celestial-calendar', id: 'calendar' },
    { label: 'Celestial Dining', href: '#astronomy-experience', id: 'dining' },
    { label: 'The Experience', href: '#astronomy-experience', id: 'experience' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0f131c]/90 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.7)] border-b border-[#31353f]/50'
            : 'bg-[#0f131c]/70 backdrop-blur-xl border-b border-white/5'
        }`}
      >
        <div className="h-20 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-16 flex items-center justify-between gap-6">
          {/* Brand Logo & Wordmark */}
          <a href="#" className="flex items-center gap-3.5 group">
            <svg
              role="img"
              aria-label="Nocturne Sanctuary Celestial Logo"
              viewBox="0 0 40 40"
              className="h-9 w-9 shrink-0 transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="38"
                height="38"
                rx="10"
                fill="#181b25"
                stroke="#f4d06f"
                strokeOpacity="0.35"
                strokeWidth="1.25"
              />
              <path
                d="M9 28.5 C9 19.5 14 14 20 14 C26 14 31 19.5 31 28.5"
                stroke="#ffeecb"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M7.5 28.5 H32.5"
                stroke="#f4d06f"
                strokeOpacity="0.6"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M20 14 V28.5"
                stroke="#ffeecb"
                strokeOpacity="0.35"
                strokeWidth="1.1"
              />
              <circle cx="20" cy="9.5" r="2.2" fill="#5dd9d9" />
            </svg>
            <div className="flex flex-col">
              <span className="font-serif-display text-2xl tracking-tight text-[#ffeecb] leading-none">
                Nocturne
              </span>
              <span className="font-mono-data text-[10px] text-[#5dd9d9] tracking-[0.2em] leading-none mt-1 uppercase font-semibold">
                Sanctuary • Moab
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`font-mono-data text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ${
                    isActive
                      ? 'text-[#ffeecb] font-bold border-b border-[#ffeecb]/60 pb-0.5'
                      : 'text-[#d0c5b2]/80 hover:text-[#ffeecb]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={onOpenReservation}
              className="relative inline-flex items-center justify-center px-4 py-2.5 rounded bg-[#262a34] hover:bg-[#31353f] text-[#ffeecb] font-mono-data text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border border-[#f4d06f]/20 hover:border-[#f4d06f]/40 shadow-[0_0_24px_rgba(244,208,111,0.18)] hover:shadow-[0_0_32px_rgba(244,208,111,0.35)]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#f4d06f]" />
                Inquire & Reserve
              </span>
            </button>

            {/* Profile Avatar Trigger */}
            <button
              onClick={() => setProfileModalOpen(!profileModalOpen)}
              title="Guest Concierge Portal"
              className="w-9 h-9 rounded-full bg-[#ffeecb] hover:bg-[#ffe08f] flex items-center justify-center transition-all shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#5dd9d9]"
            >
              <User className="w-4 h-4 text-[#3d2e00]" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded text-[#dfe2ef] hover:text-white bg-[#181b25] border border-white/10"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0a0e17] border-b border-[#31353f] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono-data text-xs uppercase tracking-widest text-[#dfe2ef] hover:text-[#ffeecb] py-2 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-3 rounded bg-[#f4d06f] text-[#3d2e00] font-mono-data text-xs font-bold uppercase tracking-wider text-center"
              >
                Inquire & Reserve Your Sky Window
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Guest Portal Popover / Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4 md:p-8 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-sm mt-16 bg-[#181b25] border border-[#f4d06f]/30 rounded-xl p-5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 text-[#dfe2ef]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#5dd9d9]" />
                <span className="font-mono-data text-xs uppercase tracking-wider text-[#ffeecb] font-bold">
                  Astrophile Member Portal
                </span>
              </div>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="text-[#99907e] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <div className="p-3 rounded bg-[#0a0e17] border border-white/5">
                <div className="flex justify-between items-center text-xs font-mono-data text-[#99907e]">
                  <span>RESERVATION STATUS</span>
                  <span className="text-[#5dd9d9] font-bold">ACTIVE PROTOCOL</span>
                </div>
                <div className="mt-1 font-serif-display text-lg text-white">
                  Dr. Elena Vance
                </div>
                <div className="text-xs text-[#d0c5b2]">Cambridge Astrophysics Institute</div>
              </div>

              <div className="text-xs font-mono-data space-y-1.5 text-[#d0c5b2]">
                <div className="flex justify-between">
                  <span>Reserved Window:</span>
                  <span className="text-[#ffeecb]">Oct 02 — Oct 05, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span>Assigned Habitat:</span>
                  <span className="text-[#5dd9d9]">Kepler Geodesic (Pod 01)</span>
                </div>
                <div className="flex justify-between">
                  <span>Private Reticle:</span>
                  <span>Planewave CDK12.5 Slewed</span>
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#0f131c] flex items-center gap-2 text-[11px] text-[#d0c5b2] border border-[#5dd9d9]/20">
                <ShieldCheck className="w-4 h-4 text-[#5dd9d9] shrink-0" />
                <span>Bortle 1 darkness bylaws enforced during your stay. Red-spectrum torches provided.</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setProfileModalOpen(false);
                  onOpenReservation();
                }}
                className="flex-1 py-2 rounded bg-[#262a34] hover:bg-[#31353f] text-[#ffeecb] font-mono-data text-[11px] font-bold uppercase tracking-wider text-center"
              >
                Modify Window
              </button>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="px-3 py-2 rounded bg-[#0a0e17] text-[#99907e] hover:text-white font-mono-data text-[11px] uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
