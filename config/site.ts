/**
 * Downtown Radio — Centralized Site & Event Configuration
 * Source of truth for all metadata, platform metrics, canonical broadcasting node,
 * social links, contacts, and unverified event (TBE) rules.
 */

export interface EventConfigItem {
  id: string;
  title: string;
  subtitle: string;
  isVerified: boolean; // CRITICAL RULE: false means unverified (TBE)
  status: 'tbe' | 'verified' | 'Open for Pitching' | 'Reviewing' | 'Sold Out' | 'Upcoming' | 'To Be Announced (TBA)' | string;
  date: string;
  time: string;
  venue: string;
  city: string;
  capacity: string;
  flyerUrl: string | null; // Leave off / null for unverified events
  flyerStatus: string;
  pitchDeadline: string;
  slotsAvailable: number;
  description: string;
  perks: string[];
  headliners?: string[];
  vibe: string;
  ticketUrl?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  frequency: string;
  canonicalBroadcastingNode: string;
  contact: {
    email: string;
    ceoEmail: string;
  };
  socials: {
    handle: string;
    instagram: string;
    tiktok: string;
    youtube: string;
    spotify: string;
    appleMusic: string;
    twitter: string;
    website: string;
  };
  stats: {
    fanTipsPaidOut: string;
    fanTipsLabel: string;
    masterOwnershipKept: string;
    masterOwnershipLabel: string;
    upcomingStatus: string;
    upcomingStatusLabel: string;
    openSlotsCount: string;
    openSlotsLabel: string;
  };
  events: EventConfigItem[];
}

export const siteConfig: SiteConfig = {
  name: 'Downtown Radio',
  shortName: 'Downtown',
  tagline: 'The Sovereign Frequency for African Independent Sound',
  frequency: '101.4 FM WAT',
  canonicalBroadcastingNode: 'Broadcasting Node: Lagos • 101.4 FM WAT',
  contact: {
    email: 'hello@downtownradio.ng',
    ceoEmail: 'dynamiteking1@gmail.com',
  },
  socials: {
    handle: '@downtownradio.ng',
    instagram: 'https://instagram.com/downtownradio.ng',
    tiktok: 'https://tiktok.com/@officialdowntownradio',
    youtube: 'https://youtube.com/@officialdowntownradio',
    spotify: 'https://open.spotify.com/playlist/4kUNGI5sdDtJugwVjYdtoA?si=ibj7i54qTMe20mEsoxggGg&utm_source=native-share-menu&pi=U3f5FYgNTg2L4&nd=1&dlsi=7816e255ec014180',
    appleMusic: 'https://music.apple.com/artist/dk-downtown',
    twitter: 'https://x.com/downtownradio_ng',
    website: 'https://downtownradio.live',
  },
  stats: {
    fanTipsPaidOut: '₦1,802,500+',
    fanTipsLabel: 'Platform-wide creator tips',
    masterOwnershipKept: '100%',
    masterOwnershipLabel: 'Master & publishing rights retained by artists',
    upcomingStatus: 'DEC 26, 2026',
    upcomingStatusLabel: 'The Last Dance • Free Registration Open',
    openSlotsCount: '4 Slots',
    openSlotsLabel: 'Open showcase performance slots',
  },
  events: [
    {
      id: 'event-last-dance',
      title: "The Last Dance '26",
      subtitle: 'Downtown Radio Presents: End-of-Year Flagship Celebration',
      isVerified: true,
      status: 'verified',
      date: 'DEC 26, 2026',
      time: '9:00 PM — 4:00 AM',
      venue: 'Kalakuta Museum, Ikeja',
      city: 'Lagos',
      capacity: 'Free Entry • Registration Required',
      flyerUrl: '/images/last-dance-poster.jpg',
      flyerStatus: 'Verified Official Poster',
      pitchDeadline: 'Open Until Dec 20, 2026',
      slotsAvailable: 4,
      description:
        "Downtown Radio presents The Last Dance '26 at the iconic Kalakuta Museum, Ikeja. Free entry with mandatory registration — lock in your free digital pass, catch live indie showcases, and experience Lagos nightlife till 4 AM.",
      perks: [
        '4 Open Showcase Performance Slots for Indie Artists',
        'Multi-angle 4K Event Recording + Live Audio Master',
        'VIP Artist Hospitality & Backstage Lounge Access',
        'Guaranteed Placement on "Downtown Showcase Selects" Playlist',
        '100% of Live Fan Tips in Naira Paid Direct to Performers',
      ],
      headliners: ['DK x Nirati Dagwi', 'Lady Donli', 'Downtown Resident DJs'],
      vibe: 'Kalakuta Heritage Courtyard, High-Voltage Sound System & All-Night Lagos Energy',
      ticketUrl: '/events#ticket-booking-section',
    },
    {
      id: 'event-creative-gathering',
      title: 'Just For Us: The Creative Gathering',
      subtitle: 'Underground Cypher, Masterclass & Indie Showcase',
      isVerified: false, // UNVERIFIED: Enforces TBE rule, no flyer image rendered
      status: 'tbe',
      date: 'Date: TBE',
      time: 'Time: TBE',
      venue: 'Venue: TBE',
      city: 'Location: TBE',
      capacity: '300 Guests (Strict RSVP)',
      flyerUrl: null,
      flyerStatus: 'Flyer: TBE',
      pitchDeadline: 'Pitch Deadline: TBE',
      slotsAvailable: 3,
      description:
        'Lagos creative hub for raw musical experimentation. An electric room filled with sound designers, independent producers, visual tastemakers, and passionate music fans. All official event details and flyers are TBE.',
      perks: [
        'Interactive Downtown Radio Live Broadcast (Streamed to 45,000 listeners)',
        'Downtown Pro Artist Spotlight Feature Article',
        'Producer Collaboration Suite access post-event',
        'Dedicated Social Media Clip Blitz across TikTok & Instagram',
      ],
      headliners: ['PsychoYP', 'Bloody Civilian', 'Underground All-Stars'],
      vibe: 'Industrial Dark Lighting, Neon Gold Strobe, High Voltage Sound System',
    },
    {
      id: 'event-soundclash',
      title: 'Downtown Sunset Soundclash',
      subtitle: 'Live Sound Systems, Beachside Alté & Experimental Beats',
      isVerified: false, // UNVERIFIED: Enforces TBE rule, no flyer image rendered
      status: 'tbe',
      date: 'Date: TBE',
      time: 'Time: TBE',
      venue: 'Venue: TBE',
      city: 'Location: TBE',
      capacity: '600 Guests',
      flyerUrl: null,
      flyerStatus: 'Flyer: TBE',
      pitchDeadline: 'Pitch Deadline: TBE',
      slotsAvailable: 5,
      description:
        'Where ocean breeze meets heavy sub-bass and soulful chord progressions. The end-of-year celebration for the Downtown Radio community. Event dates, location, and official flyer are TBE.',
      perks: [
        'Main Stage performance slot with full live band support',
        '₦250,000 Appearance fee for selected acts',
        'Direct label scout presence from Downtown Pro & partner labels',
        'VIP Cabana access for artist crew',
      ],
      headliners: ['Tay Iwar', 'Cruel Santino', 'Downtown Sound System'],
      vibe: 'Golden Hour Sunset, Ocean Mist, Heavy Basslines & Boho Rugs',
    },
  ],
};

/**
 * Event Verification Helpers
 */
export function isEventVerified(event?: { isVerified?: boolean; status?: string } | null): boolean {
  if (!event) return false;
  return event.isVerified === true && event.status === 'verified';
}

export function getEventDateLabel(event?: { isVerified?: boolean; status?: string; date?: string } | null): string {
  if (event && isEventVerified(event) && event.date && event.date !== 'TBE' && !event.date.includes('TBE')) {
    return event.date;
  }
  return 'Date: TBE';
}

export function getEventLocationLabel(event?: { isVerified?: boolean; status?: string; venue?: string; city?: string } | null): string {
  if (event && isEventVerified(event) && event.venue && event.venue !== 'TBE' && !event.venue.includes('TBE')) {
    return `${event.venue}${event.city ? ` • ${event.city}` : ''}`;
  }
  return 'Location: TBE';
}

export function getEventFlyerUrl(event?: { isVerified?: boolean; status?: string; flyerUrl?: string | null } | null): string | null {
  if (event && isEventVerified(event) && event.flyerUrl) {
    return event.flyerUrl;
  }
  return null; // Do NOT render flyers for unverified events
}
