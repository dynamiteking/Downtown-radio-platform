'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '../context/StoreContext';
import { useAudio } from '../context/AudioContext';
import { siteConfig } from '../src/config/site';
import {
  Radio,
  Disc,
  Calendar,
  LayoutDashboard,
  Crown,
  Menu,
  X,
  Ticket,
  Sun,
  Moon,
  ChevronDown,
  Sparkles,
  Mic2,
  Mail,
  ExternalLink,
  Share2,
  Headphones,
} from 'lucide-react';

interface DropdownItem {
  label: string;
  sublabel?: string;
  href?: string;
  badge?: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

interface NavGroup {
  id: string;
  label: string;
  items: DropdownItem[];
}

export default function Header() {
  const {
    setProModalOpen,
    setOpenLetterOpen,
    setTicketModalOpen,
    openPitchModal,
    setUserRole,
    theme,
    toggleTheme,
    events,
  } = useStore();

  const { isPlaying } = useAudio();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const navGroups: NavGroup[] = [
    {
      id: 'events',
      label: 'Events',
      items: [
        {
          label: "The Last Dance '26",
          sublabel: 'Dec 26 • Kalakuta Museum • Free',
          badge: 'DEC 26',
          icon: <Ticket className="w-4 h-4 text-gold-400" />,
          onClick: () => setTicketModalOpen(true),
        },
        {
          label: 'All Upcoming Events',
          sublabel: 'Dates, video reels & lineup',
          href: '/events',
          icon: <Calendar className="w-4 h-4 text-amber-400" />,
        },
        {
          label: 'Apply to Perform',
          sublabel: '4 Showcase Slots Open',
          badge: '4 SLOTS',
          icon: <Mic2 className="w-4 h-4 text-emerald-400" />,
          onClick: () => {
            if (events[0]) {
              openPitchModal(events[0]);
            } else {
              router.push('/events');
            }
          },
        },
      ],
    },
    {
      id: 'music',
      label: 'Music / Radio',
      items: [
        {
          label: 'Music Hub Feed',
          sublabel: 'Stream Afro-electronic & Alté',
          href: '/fan-hub',
          icon: <Disc className="w-4 h-4 text-gold-400" />,
        },
        {
          label: 'Curated Playlists & Tips',
          sublabel: 'Tip creators in Naira (₦)',
          href: '/music',
          icon: <Headphones className="w-4 h-4 text-amber-400" />,
        },
        {
          label: '101.4 FM WAT Broadcast',
          sublabel: isPlaying ? 'Live Audio Active' : 'Ready to Stream',
          href: '/fan-hub',
          icon: <Radio className="w-4 h-4 text-emerald-400" />,
        },
      ],
    },
    {
      id: 'artists',
      label: 'Artists',
      items: [
        {
          label: 'Artist Portal & Upload',
          sublabel: '100% master ownership kept',
          href: '/artist-dashboard',
          icon: <LayoutDashboard className="w-4 h-4 text-gold-400" />,
          onClick: () => setUserRole('artist'),
        },
        {
          label: 'Downtown Pro',
          sublabel: '0% tip fee • Priority showcases',
          badge: '₦5,000/mo',
          href: '/artist-dashboard#downtown-pro-section',
          icon: <Crown className="w-4 h-4 text-amber-400" />,
          onClick: () => {
            setUserRole('artist');
            setProModalOpen(true);
          },
        },
        {
          label: 'Global DSP Distribution',
          sublabel: 'Spotify, Apple Music & 20+ DSPs',
          href: '/artist-dashboard#distribution-hub-section',
          icon: <Share2 className="w-4 h-4 text-zinc-300" />,
        },
      ],
    },
    {
      id: 'manifesto',
      label: 'Manifesto',
      items: [
        {
          label: 'Who We Are (Open Letter)',
          sublabel: 'Our mission for independent sound',
          icon: <Mail className="w-4 h-4 text-gold-400" />,
          onClick: () => setOpenLetterOpen(true),
        },
        {
          label: 'About & DK (CEO)',
          sublabel: 'Ecosystem & founder story',
          href: '/about',
          icon: <Sparkles className="w-4 h-4 text-amber-400" />,
        },
      ],
    },
  ];

  const handleItemAction = (item: DropdownItem) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (item.onClick) {
      item.onClick();
    }
    if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-charcoal-950/90 backdrop-blur-xl border-b border-white/5 transition-all shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 w-full">
          {/* ZONE 1: BRAND IDENTITY (LEFT) */}
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              onClick={() => {
                setMobileMenuOpen(false);
                setOpenDropdown(null);
              }}
              className="flex items-center space-x-2.5 sm:space-x-3 group focus:outline-none text-left"
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-gold-500 shadow-gold-glow group-hover:scale-105 transition-all duration-300 bg-gold-500 flex-shrink-0">
                <img
                  src="/images/downtown-radio-logo.jpg"
                  alt="Downtown Radio Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
                {isPlaying && (
                  <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/60 flex items-end justify-center gap-0.5 pb-0.5">
                    <span className="w-1 bg-gold-400 rounded-full animate-spectrum" style={{ animationDelay: '0.1s' }} />
                    <span className="w-1 bg-gold-400 rounded-full animate-spectrum" style={{ animationDelay: '0.3s' }} />
                    <span className="w-1 bg-gold-400 rounded-full animate-spectrum" style={{ animationDelay: '0.2s' }} />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="text-sm sm:text-base font-black tracking-tight text-white uppercase group-hover:text-gold-400 transition-colors">
                    DOWNTOWN
                  </span>
                  <span className="text-sm sm:text-base font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                    RADIO
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[9px] sm:text-[10px] tracking-wider text-zinc-400 font-mono truncate">
                  <span className={`inline-block w-1.5 h-1.5 rounded-full flex-shrink-0 ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-gold-500'}`} />
                  <span>101.4 FM WAT</span>
                  <span className="hidden sm:inline">• Lagos</span>
                </div>
              </div>
            </Link>
          </div>

          {/* ZONE 2: MINIMAL DROPDOWN NAVIGATION (DESKTOP) */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center p-1 rounded-2xl bg-charcoal-900/70 border border-white/5 backdrop-blur-md space-x-1"
            aria-label="Primary Navigation"
          >
            {navGroups.map(group => {
              const isOpen = openDropdown === group.id;
              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                      isOpen
                        ? 'text-gold-400 bg-charcoal-800 border border-gold-500/30'
                        : 'text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-gold-400' : 'text-zinc-500'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50 animate-fade-in">
                      <div className="rounded-2xl bg-charcoal-900/98 backdrop-blur-2xl border border-gold-500/25 shadow-2xl p-2 space-y-1">
                        {group.items.map(item => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => handleItemAction(item)}
                            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-charcoal-800/90 transition-colors flex items-start gap-3 group/item"
                          >
                            <div className="mt-0.5 p-1.5 rounded-lg bg-charcoal-850 border border-white/5 group-hover/item:border-gold-500/40 transition-colors flex-shrink-0">
                              {item.icon}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-white group-hover/item:text-gold-400 transition-colors">
                                  {item.label}
                                </span>
                                {item.badge && (
                                  <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-300 border border-gold-500/30 flex-shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              {item.sublabel && (
                                <span className="text-[11px] text-zinc-400 block truncate mt-0.5">
                                  {item.sublabel}
                                </span>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* ZONE 3: PRIMARY CTA + THEME TOGGLE (DESKTOP / TABLET) */}
          <div className="hidden sm:flex items-center space-x-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => setTicketModalOpen(true)}
              className="px-4 py-2 rounded-xl text-xs font-black text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all duration-200 transform active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Ticket className="w-3.5 h-3.5 text-charcoal-950" />
              <span>Get Free Ticket</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl text-zinc-300 hover:text-gold-400 bg-charcoal-800/80 hover:bg-charcoal-700/80 border border-white/10 transition-all flex items-center justify-center gap-1.5 text-xs font-semibold flex-shrink-0"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-amber-400" />
              )}
            </button>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex sm:hidden items-center space-x-2 flex-shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl text-zinc-300 bg-charcoal-800 border border-white/10 flex-shrink-0"
              aria-label="Toggle theme mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-amber-400" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-zinc-300 hover:text-white bg-charcoal-800 border border-white/10 flex-shrink-0"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-gold-400" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-charcoal-900/98 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-4 shadow-2xl max-h-[82vh] overflow-y-auto animate-fade-in">
          {/* Primary Free Pass CTA */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setTicketModalOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-xs font-black text-charcoal-950 bg-gold-gradient shadow-gold-glow"
          >
            <Ticket className="w-4 h-4 text-charcoal-950" />
            <span>Get Free Ticket — Last Dance (Dec 26)</span>
          </button>

          {/* Grouped Categories */}
          <div className="grid grid-cols-1 gap-3">
            {navGroups.map(group => (
              <div
                key={group.id}
                className="rounded-2xl bg-charcoal-850/80 border border-white/5 p-3 space-y-1.5"
              >
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 px-1 block">
                  {group.label}
                </span>
                {group.items.map(item => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleItemAction(item)}
                    className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-charcoal-800 transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.icon}
                      <span className="text-xs font-semibold text-zinc-200 truncate">
                        {item.label}
                      </span>
                    </div>
                    {item.badge && (
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 flex-shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 px-1 font-mono">
            <span>Official Channels</span>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:underline flex items-center gap-1 font-bold"
            >
              <span>{siteConfig.socials.handle}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
