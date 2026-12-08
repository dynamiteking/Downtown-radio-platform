import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '../context/StoreContext';
import { AudioProvider } from '../context/AudioContext';
import Header from '../components/Header';
import AudioPlayer from '../components/AudioPlayer';
import TippingModal from '../components/TippingModal';
import PitchModal from '../components/PitchModal';
import DistributionModal from '../components/DistributionModal';
import ArtistOnboardingModal from '../components/ArtistOnboardingModal';
import AuthModal from '../components/AuthModal';
import OpenLetterModal from '../components/OpenLetterModal';
import NotificationToast from '../components/NotificationToast';
import Floating3DGraphics from '../components/Floating3DGraphics';
import Footer from '../components/Footer';
import StructuredData from '../components/StructuredData';
import PWAInstallPrompt from '../components/PWAInstallPrompt';
import TicketRegistrationModal from '../components/TicketRegistrationModal';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://downtownradio.live';

export const viewport: Viewport = {
  themeColor: '#FF9F1C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Downtown Radio — African Independent Music, Naira Tipping & Live Events',
    template: '%s | Downtown Radio (101.4 FM WAT)',
  },
  description:
    'Official platform of Downtown Radio (101.4 FM WAT). Register free for The Last Dance \'26 (Dec 26 at Kalakuta Museum, Ikeja), stream uncompressed Alté & Afro-fusion, tip indie artists directly in Naira, and distribute music worldwide.',
  applicationName: 'Downtown Radio',
  authors: [
    { name: 'DK (CEO & Pioneer)', url: `${siteUrl}/about` },
    { name: 'Downtown Radio Team', url: siteUrl },
  ],
  generator: 'Next.js',
  keywords: [
    'Downtown Radio',
    'Downtown Radio 101.4 FM',
    "The Last Dance '26",
    'Last Dance Dec 26 Lagos',
    'Kalakuta Museum Ikeja Event',
    'Free Lagos Party December 26',
    'Lagos Independent Music',
    'African Independent Music',
    'Alté',
    'Afro-Fusion',
    'DK Downtown Radio',
    'Nirati Dagwi ATWN',
    'ROAD TO DOWNTOWN Spotify',
    'Direct Fan Tipping Nigeria',
    'Naira Music Tipping',
    'Music Distribution Spotify Apple Boomplay',
  ],
  icons: {
    icon: '/images/downtown-radio-logo.jpg',
    apple: '/images/downtown-radio-logo.jpg',
  },
  referrer: 'origin-when-cross-origin',
  creator: 'Downtown Radio Media',
  publisher: 'Downtown Radio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Downtown Radio — African Independent Music, Naira Tipping & Live Events',
    description:
      'Stream uncompressed independent African music, tip artists directly in Naira, pitch unreleased tracks for upcoming showcases (Dates, Locations & Flyers: TBE), and distribute to 20+ global DSPs with 100% master retention.',
    url: siteUrl,
    siteName: 'Downtown Radio',
    images: [
      {
        url: '/images/last-dance-poster.jpg',
        width: 824,
        height: 1024,
        alt: "Downtown Radio Presents The Last Dance '26 — Dec 26 at Kalakuta Museum, Ikeja",
      },
      {
        url: '/images/downtown-radio-logo.jpg',
        width: 800,
        height: 800,
        alt: 'Downtown Radio Official Logo',
      },
    ],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Downtown Radio — The Last Dance '26 (Dec 26) & Indie Music Ecosystem",
    description:
      "Register free for The Last Dance '26 at Kalakuta Museum, Ikeja (Dec 26), stream raw Alté music, tip indie artists in Naira, and distribute master recordings worldwide.",
    creator: '@downtownradio_ng',
    images: ['/images/last-dance-poster.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Music & Entertainment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Schema.org Structured Data for Google, Bing, SearchGPT & ChatGPT */}
        <StructuredData />
        <link rel="author" href="/llms.txt" />
      </head>
      <body className="bg-charcoal-900 text-zinc-100 min-h-screen flex flex-col selection:bg-gold-500 selection:text-charcoal-950 w-full max-w-full overflow-x-hidden relative">
        <StoreProvider>
          <AudioProvider>
            {/* Global Header */}
            <Header />

            {/* Immersive 3D Scroll Graphics & Ambient Particles */}
            <Floating3DGraphics />

            {/* Notification Toasts & PWA Install Prompt */}
            <PWAInstallPrompt />
            <NotificationToast />

            {/* Main Application Body with Bottom Safe Area for Floating Player */}
            <main className="flex-1 pb-28 sm:pb-36 w-full max-w-full overflow-x-hidden">
              {children}
            </main>

            {/* Global Footer */}
            <Footer />

            {/* Interactive Modals */}
            <TicketRegistrationModal />
            <TippingModal />
            <PitchModal />
            <DistributionModal />
            <ArtistOnboardingModal />
            <AuthModal />
            <OpenLetterModal />

            {/* Persistent Bottom Audio Player Bar */}
            <AudioPlayer />
          </AudioProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
