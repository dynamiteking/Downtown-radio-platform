'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useAudio } from '../context/AudioContext';
import { siteConfig, isEventVerified } from '../src/config/site';
import {
  Ticket,
  Calendar,
  MapPin,
  Clock,
  Mic2,
  Headphones,
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Banknote,
  Sparkles,
  Instagram,
  Youtube,
  Disc,
  Radio,
  Mail,
  Heart,
  Music2,
  CheckCircle2,
  Film,
} from 'lucide-react';

interface RecapVideo {
  id: string;
  src: string;
  title: string;
  tag: string;
  colSpan: string;
}

const RECAP_VIDEOS: RecapVideo[] = [
  {
    id: 'kalakuta-movement',
    src: '/videos/downtown-radio-kalakuta-movement.mp4',
    title: 'Kalakuta Nights & Rooftop Energy',
    tag: 'LIVE ARCHIVE',
    colSpan: 'lg:col-span-7',
  },
  {
    id: 'fest-cooked',
    src: '/videos/downtown-fest-cooked-reel.mp4',
    title: 'Downtown Fest Crowd Highlights',
    tag: 'FESTIVAL RECAP',
    colSpan: 'lg:col-span-5',
  },
];

const FEATURED_ARTISTS = [
  {
    id: 'artist-dk',
    name: 'DK x Nirati Dagwi',
    genre: 'Alté / Afro-Fusion',
    avatar: '/images/dk/dk-artistic-focus-red.jpg',
    listeners: '184.6K monthly listeners',
    trackIndex: 0,
    spotifyUrl: 'https://open.spotify.com/artist/dk-downtown',
  },
  {
    id: 'artist-donli',
    name: 'Lady Donli & Odunsi',
    genre: 'Alté / Rooftop Soul',
    avatar: '/images/gallery/downtown-event-4-artist-performer.jpg',
    listeners: '284.5K streams',
    trackIndex: 4,
    spotifyUrl: 'https://open.spotify.com',
  },
  {
    id: 'artist-cavemen',
    name: 'The Cavemen & Somadina',
    genre: 'Highlife Soul',
    avatar: '/images/gallery/downtown-event-3-creators.jpg',
    listeners: '462.1K streams',
    trackIndex: 6,
    spotifyUrl: 'https://open.spotify.com',
  },
  {
    id: 'artist-yp',
    name: 'PsychoYP & Minz',
    genre: 'Afro-Drill / Alté',
    avatar: '/images/gallery/downtown-event-1-fans.jpg',
    listeners: '391.2K streams',
    trackIndex: 5,
    spotifyUrl: 'https://open.spotify.com',
  },
];

function VideoReelCard({ reel }: { reel: RecapVideo }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPaused(false);
    } else {
      videoRef.current.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div
      onClick={togglePlay}
      className={`${reel.colSpan} group relative h-[300px] sm:h-[360px] rounded-3xl overflow-hidden bg-charcoal-950 border border-white/10 hover:border-gold-500/50 shadow-2xl cursor-pointer transition-all duration-300`}
    >
      <video
        ref={videoRef}
        src={reel.src}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-charcoal-950/85 text-gold-400 border border-gold-500/40 backdrop-blur-md flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          <span>{reel.tag}</span>
        </span>

        <button
          type="button"
          onClick={toggleMute}
          className="px-3 py-1.5 rounded-full bg-charcoal-950/80 hover:bg-charcoal-900 border border-white/15 text-[11px] font-mono text-white backdrop-blur-md flex items-center gap-1.5 transition-colors"
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-zinc-300" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-gold-400">Sound On</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Title & Play state */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
        <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
          {reel.title}
        </h3>
        <div className="w-10 h-10 rounded-full bg-gold-gradient text-charcoal-950 flex items-center justify-center shadow-gold-glow flex-shrink-0">
          {isPaused ? (
            <Play className="w-4 h-4 fill-charcoal-950 ml-0.5" />
          ) : (
            <Pause className="w-4 h-4 fill-charcoal-950" />
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const {
    tracks,
    events,
    fanMessages,
    setTicketModalOpen,
    openPitchModal,
    openTippingModal,
    setOpenLetterOpen,
    setUserRole,
  } = useStore();
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudio();

  const leadTrack = tracks[0];
  const isLeadPlaying = currentTrack?.id === leadTrack?.id && isPlaying;
  const upcomingEvents = events.slice(0, 2);
  const trendingTracks = tracks.slice(0, 4);

  const handlePlayTrack = (track: (typeof tracks)[0]) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track);
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-16 sm:space-y-24">
      {/* Ambient Nightlife Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[780px] h-[380px] bg-gradient-to-tr from-gold-500/15 via-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ===================================================================== */}
      {/* 1. HERO SECTION — FEATURED EVENT ("LAST DANCE" — DEC 26, 2026)        */}
      {/* ===================================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-1 sm:pt-4"
      >
        {/* Left: Editorial Copy & Free Ticket CTA */}
        <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
          {/* Date & Policy Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500 text-charcoal-950 text-xs font-mono font-black uppercase tracking-wider shadow-gold-glow">
              <Calendar className="w-3.5 h-3.5" />
              <span>DEC 26, 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-charcoal-850 border border-gold-500/35 text-[11px] font-mono font-bold uppercase tracking-wider text-gold-300">
              <span>FREE ENTRY • REGISTRATION REQUIRED</span>
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-400">
              Downtown Radio Flagship Experience
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.02]">
              The{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-400 to-orange-400">
                Last Dance
              </span>{' '}
              &apos;26
            </h1>
          </div>

          {/* Venue & Time Pill Row */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-mono text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Kalakuta Museum, Ikeja</span>
            </span>
            <span className="text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>9:00 PM — 4:00 AM</span>
            </span>
          </div>

          {/* Crisp 1-Line Hook */}
          <p className="text-sm sm:text-lg text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Lagos&apos; end-of-year sound celebration — live indie showcases, electric DJ sets, and unfiltered nightlife energy. Free entry with RSVP.
          </p>

          {/* Primary CTA + Quick Stream Toggle */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
            <button
              type="button"
              onClick={() => setTicketModalOpen(true)}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-black text-sm text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2.5"
            >
              <Ticket className="w-4 h-4 text-charcoal-950" />
              <span>Get Free Ticket / Register to Attend</span>
            </button>

            {leadTrack && (
              <button
                type="button"
                onClick={() => handlePlayTrack(leadTrack)}
                className="w-full sm:w-auto px-5 py-4 rounded-2xl font-bold text-xs sm:text-sm text-zinc-200 hover:text-white bg-charcoal-900/90 hover:bg-charcoal-800 border border-white/10 hover:border-gold-500/40 transition-all flex items-center justify-center gap-2"
              >
                {isLeadPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-gold-400 fill-gold-400" />
                    <span>Pause &quot;Fur Sure&quot;</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-gold-400 fill-gold-400" />
                    <span>Play Radio Stream</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Right: Featured Last Dance Poster Container */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <button
            type="button"
            onClick={() => setTicketModalOpen(true)}
            className="group relative w-full max-w-[380px] aspect-[824/1024] rounded-3xl overflow-hidden border-2 border-gold-500/50 shadow-gold-glow-lg bg-charcoal-900 hover:border-gold-400 transition-all duration-300 text-left"
            aria-label="Open Last Dance free ticket registration"
          >
            <img
              src="/images/last-dance-poster.jpg"
              alt="Downtown Radio Presents The Last Dance '26 — Dec 26 at Kalakuta Museum, Ikeja"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gold-400 block">
                  TAP TO RSVP FREE
                </span>
                <span className="text-xs font-bold text-white">
                  Instant Digital QR Pass
                </span>
              </div>
              <span className="w-9 h-9 rounded-full bg-gold-gradient text-charcoal-950 flex items-center justify-center shadow-gold-glow group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        </div>
      </motion.section>

      {/* ===================================================================== */}
      {/* 2. UPCOMING EVENTS & SHOWCASE SLOTS                                   */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold-400 block mb-1">
              LIVE SCHEDULE & STAGE ACCESS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-white transition-colors"
          >
            <span>View Full Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Event Cards */}
          {upcomingEvents.map(event => {
            const verified = isEventVerified(event);
            const isLastDance = event.id === 'event-last-dance';

            return (
              <div
                key={event.id}
                className={`rounded-3xl p-6 bg-charcoal-900/90 border transition-all duration-300 flex flex-col justify-between shadow-xl ${
                  isLastDance
                    ? 'border-gold-500/50 hover:border-gold-400'
                    : 'border-white/10 hover:border-gold-500/35'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider ${
                        verified
                          ? 'bg-gold-500 text-charcoal-950'
                          : 'bg-charcoal-800 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {verified ? event.date : 'STATUS: TBE'}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {verified ? 'FREE ENTRY' : 'WAITLIST'}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight">
                      {event.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                      {event.subtitle}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-white/5 text-xs text-zinc-300 font-mono">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                      <span className="truncate">
                        {verified ? `${event.venue}, ${event.city}` : 'Location: TBE'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                      <span>{verified ? event.time : 'Time: TBE'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  {isLastDance ? (
                    <button
                      type="button"
                      onClick={() => setTicketModalOpen(true)}
                      className="w-full py-3 rounded-xl font-black text-xs text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Ticket className="w-4 h-4 text-charcoal-950" />
                      <span>Get Free Ticket</span>
                    </button>
                  ) : (
                    <Link
                      href="/events#tbe-alert"
                      className="w-full py-3 rounded-xl font-bold text-xs text-white bg-charcoal-800 hover:bg-charcoal-700 border border-white/10 hover:border-gold-500/40 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Join Priority Alert</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}

          {/* Dedicated Artist Showcase Slots Card inside Events Section */}
          <div className="rounded-3xl p-6 bg-gradient-to-br from-amber-500/15 via-charcoal-900 to-charcoal-950 border-2 border-gold-500/40 flex flex-col justify-between shadow-gold-glow">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  4 SLOTS OPEN FOR SHOWCASE
                </span>
                <Mic2 className="w-5 h-5 text-gold-400" />
              </div>

              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  Perform on Our Stage
                </h3>
                <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed">
                  Independent artists can pitch unreleased tracks for live showcase slots at The Last Dance & upcoming Lagos stages.
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                  <span>Full live sound + 4K recap reel</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                  <span>100% live Naira fan tips kept</span>
                </div>
              </div>
            </div>

            <div className="pt-5">
              <button
                type="button"
                onClick={() => events[0] && openPitchModal(events[0])}
                className="w-full py-3 rounded-xl font-black text-xs text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all flex items-center justify-center gap-2"
              >
                <Mic2 className="w-4 h-4 text-charcoal-950" />
                <span>Apply to Perform</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. PREVIOUS EVENTS VIDEO REEL (VISUAL PROOF)                          */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold-400 inline-flex items-center gap-1.5 mb-1">
              <Film className="w-3.5 h-3.5" />
              <span>VISUAL PROOF</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Inside Previous Editions
            </h2>
          </div>
          <span className="text-xs font-mono text-zinc-400">
            Tap any reel for sound
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {RECAP_VIDEOS.map(reel => (
            <VideoReelCard key={reel.id} reel={reel} />
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. OFFICIAL SOCIALS & COMMUNITY STRIP                                 */}
      {/* ===================================================================== */}
      <section className="rounded-3xl p-5 sm:p-7 bg-charcoal-900/90 border border-white/10 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 block">
              PLUG INTO THE FREQUENCY
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
              Follow Downtown Radio ({siteConfig.socials.handle})
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-charcoal-850 hover:bg-charcoal-800 border border-white/10 hover:border-gold-500/50 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
            >
              <Instagram className="w-4 h-4 text-gold-400" />
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>

            <a
              href={siteConfig.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-charcoal-850 hover:bg-charcoal-800 border border-white/10 hover:border-gold-500/50 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
              title="TikTok: @officialdowntownradio"
            >
              <Music2 className="w-4 h-4 text-amber-300" />
              <span>TikTok</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>

            <a
              href={siteConfig.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-charcoal-850 hover:bg-charcoal-800 border border-white/10 hover:border-gold-500/50 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
              title="YouTube: @officialdowntownradio"
            >
              <Youtube className="w-4 h-4 text-rose-400" />
              <span>YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>

            <a
              href={siteConfig.socials.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-charcoal-850 hover:bg-charcoal-800 border border-white/10 hover:border-emerald-400/50 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
            >
              <Disc className="w-4 h-4 text-emerald-400" />
              <span>Spotify Playlist</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>
          </div>
        </div>

        {/* Official Spotify Playlist Spotlight ("ROAD TO DOWNTOWN") */}
        <a
          href={siteConfig.socials.spotify}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-500/40 group-hover:border-emerald-400 shadow-lg flex-shrink-0 bg-charcoal-800">
              <img
                src="/images/road-to-downtown-spotify.jpg"
                alt="ROAD TO DOWNTOWN (Future *Past *Present) Spotify Playlist Cover"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest text-emerald-400">
                <Disc className="w-3 h-3" />
                <span>OFFICIAL SPOTIFY PLAYLIST</span>
              </span>
              <h3 className="text-base sm:text-lg font-black text-white group-hover:text-emerald-400 transition-colors truncate">
                ROAD TO DOWNTOWN (Future *Past *Present)
              </h3>
              <p className="text-xs text-zinc-400 truncate">
                Official soundtrack leading into The Last Dance &apos;26
              </p>
            </div>
          </div>

          <span className="px-5 py-2.5 rounded-xl bg-emerald-500/15 group-hover:bg-emerald-500 text-emerald-300 group-hover:text-charcoal-950 border border-emerald-500/40 text-xs font-black transition-all inline-flex items-center justify-center gap-2 flex-shrink-0">
            <span>Listen on Spotify</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>
      </section>

      {/* ===================================================================== */}
      {/* 5. ECOSYSTEM SPLIT: ARTISTS, MUSIC LOVERS & EVENT TICKETS             */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold-400 block mb-1">
            CHOOSE YOUR PATHWAY
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Built for Creators, Fans & Nightlife Culture
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pathway 1: For Artists */}
          <div className="rounded-3xl p-6 bg-charcoal-900/90 border border-white/10 hover:border-gold-500/50 transition-all flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/15 border border-gold-500/35 text-gold-400 flex items-center justify-center">
                <Mic2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">For Artists</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Create your artist profile, upload tracks, apply for open showcase slots, and receive 100% fan tip payouts straight to your bank.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/artist-dashboard"
                onClick={() => setUserRole('artist')}
                className="w-full py-3.5 px-4 rounded-2xl font-bold text-xs text-white bg-charcoal-800 hover:bg-charcoal-700 border border-gold-500/30 hover:border-gold-400 transition-all flex items-center justify-center gap-2"
              >
                <span>Open Artist Portal</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
            </div>
          </div>

          {/* Pathway 2: For Music Lovers */}
          <div className="rounded-3xl p-6 bg-charcoal-900/90 border border-white/10 hover:border-amber-400/50 transition-all flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-300 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">For Music Lovers</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Stream curated Afro-electronic & indie tracks, explore artist profiles, listen via Spotify/streaming links, and tip creators directly.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/fan-hub"
                onClick={() => setUserRole('fan')}
                className="w-full py-3.5 px-4 rounded-2xl font-bold text-xs text-white bg-charcoal-800 hover:bg-charcoal-700 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center justify-center gap-2"
              >
                <span>Enter Music Hub</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>

          {/* Pathway 3: Event Tickets & Access */}
          <div className="rounded-3xl p-6 bg-charcoal-900/90 border border-gold-500/40 hover:border-gold-400 transition-all flex flex-col justify-between shadow-gold-glow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 text-gold-300 flex items-center justify-center">
                <Ticket className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">Event Tickets & Access</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Register for free entry passes for The Last Dance (Dec 26) or reserve priority access for upcoming Downtown Radio experiences.
              </p>
            </div>
            <div className="pt-6">
              <button
                type="button"
                onClick={() => setTicketModalOpen(true)}
                className="w-full py-3.5 px-4 rounded-2xl font-black text-xs text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4 text-charcoal-950" />
                <span>Register Free Pass</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. FEATURED ARTISTS, TRACKS, MANIFESTO & LIVE FAN TIPS ("WHO WE ARE") */}
      {/* ===================================================================== */}
      <section className="space-y-12">
        {/* 6A. Featured Artists & Streamable Tracks */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold-400 block mb-1">
                ON ROTATION NOW
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Featured Artists & Sounds
              </h2>
            </div>
            <Link
              href="/fan-hub"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-white transition-colors"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Featured Artist Profiles Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_ARTISTS.map(artist => {
              const artistTrack = tracks[artist.trackIndex] || tracks[0];
              const isArtistTrackPlaying = currentTrack?.id === artistTrack?.id && isPlaying;

              return (
                <div
                  key={artist.id}
                  className="group rounded-2xl p-3.5 bg-charcoal-900/90 border border-white/10 hover:border-gold-500/45 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-gold-500/30 bg-charcoal-800">
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-black text-white truncate">
                        {artist.name}
                      </h3>
                      <p className="text-[10px] text-gold-400 font-mono truncate">
                        {artist.genre}
                      </p>
                      <p className="text-[10px] text-zinc-500 truncate">
                        {artist.listeners}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => artistTrack && handlePlayTrack(artistTrack)}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-charcoal-800 hover:bg-gold-500 hover:text-charcoal-950 text-[11px] font-bold text-zinc-200 transition-colors flex items-center justify-center gap-1.5"
                    >
                      {isArtistTrackPlaying ? (
                        <>
                          <Pause className="w-3 h-3 fill-current" />
                          <span>Playing</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                    <a
                      href={artist.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-charcoal-800 hover:bg-emerald-500/20 text-emerald-400 border border-white/5 transition-colors"
                      title="Listen on Spotify"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Streamable Tracks Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {trendingTracks.map(track => {
              const active = currentTrack?.id === track.id && isPlaying;
              return (
                <div
                  key={track.id}
                  className={`p-3.5 rounded-2xl bg-charcoal-900/90 border transition-all flex items-center justify-between gap-3 ${
                    active ? 'border-gold-500 shadow-gold-glow' : 'border-white/5 hover:border-gold-500/35'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => handlePlayTrack(track)}
                      className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 group/play"
                      aria-label={active ? `Pause ${track.title}` : `Play ${track.title}`}
                    >
                      <img
                        src={track.coverUrl}
                        alt={track.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                        {active ? (
                          <Pause className="w-4 h-4 text-gold-400 fill-gold-400" />
                        ) : (
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                        )}
                      </div>
                    </button>
                    <div className="min-w-0">
                      <h4 className="text-sm font-black text-white truncate">
                        {track.title}
                      </h4>
                      <p className="text-xs text-zinc-400 truncate">
                        {track.artist} • <span className="text-gold-400 font-mono">{track.genre}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openTippingModal(track)}
                    className="px-3 py-2 rounded-xl text-xs font-black text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:scale-105 active:scale-95 transition-transform flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Banknote className="w-3.5 h-3.5 text-charcoal-950" />
                    <span>Tip (₦)</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6B. "Who We Are & What People Say" (Manifesto Summary + Live Fan Tips) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Who We Are — Concise Manifesto Summary Card */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-charcoal-850 via-charcoal-900 to-charcoal-950 border border-gold-500/35 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-[10px] font-mono font-black uppercase tracking-wider text-gold-400">
                <Radio className="w-3 h-3" />
                <span>WHO WE ARE • THE MANIFESTO</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                Direct Fan Power Over Cents-Per-Stream.
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                50 true fans backing an independent artist directly in Naira beats 500,000 algorithmic skips. Downtown Radio unites live Lagos culture, lossless streaming, and 100% creator patronage.
              </p>

              <div className="flex items-center gap-4 pt-2 text-xs font-mono">
                <div>
                  <span className="text-lg font-black text-gold-400 block">
                    {siteConfig.stats.fanTipsPaidOut}
                  </span>
                  <span className="text-[10px] text-zinc-400">Tips Paid to Creators</span>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div>
                  <span className="text-lg font-black text-white block">
                    {siteConfig.stats.masterOwnershipKept}
                  </span>
                  <span className="text-[10px] text-zinc-400">Master Ownership Kept</span>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setOpenLetterOpen(true)}
                className="px-5 py-3 rounded-xl font-black text-xs text-charcoal-950 bg-gold-gradient shadow-gold-glow hover:shadow-gold-glow-lg transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-charcoal-950" />
                <span>Read Full Manifesto</span>
              </button>
              <Link
                href="/about"
                className="px-4 py-3 rounded-xl font-bold text-xs text-zinc-200 hover:text-white bg-charcoal-800 border border-white/10 hover:border-gold-500/40 transition-all flex items-center gap-1.5"
              >
                <span>Our Story & DK</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
              </Link>
            </div>
          </div>

          {/* What People Say — Real Fan Tips & Community Social Proof */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-7 bg-charcoal-900/90 border border-white/10 flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 block">
                  WHAT PEOPLE SAY • LIVE PATRONAGE
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  Real Fan Tips & Shoutouts
                </h3>
              </div>
              <Link
                href="/fan-hub"
                className="text-xs font-bold text-gold-400 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span>Send a Tip</span>
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              </Link>
            </div>

            <div className="space-y-3">
              {fanMessages.slice(0, 3).map(msg => (
                <div
                  key={msg.id}
                  className="p-4 rounded-2xl bg-charcoal-850/90 border border-white/5 hover:border-gold-500/30 transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={msg.fanAvatar}
                        alt={msg.fanName}
                        className="w-8 h-8 rounded-full object-cover border border-gold-500/30 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white block truncate">
                          {msg.fanName}
                        </span>
                        <span className="text-[10px] text-zinc-500 truncate block">
                          Backed &quot;{msg.trackTitle}&quot; • {msg.date}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono font-black text-emerald-400 flex-shrink-0">
                      +₦{msg.amount.toLocaleString()}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 italic leading-relaxed">
                    &ldquo;{msg.message}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
