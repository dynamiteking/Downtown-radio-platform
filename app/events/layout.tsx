import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Events & The Last Dance '26 (Dec 26) — Downtown Radio",
  description:
    "Register free for The Last Dance '26 (Dec 26 at Kalakuta Museum, Ikeja), apply for 4 open showcase performance slots, and explore previous Downtown Radio event reels.",
  alternates: {
    canonical: '/events',
  },
  openGraph: {
    title: "Events & The Last Dance '26 (Dec 26) — Downtown Radio",
    description:
      "Register free for The Last Dance '26 (Dec 26 at Kalakuta Museum, Ikeja) or apply for upcoming artist showcase slots.",
    url: '/events',
    images: ['/images/last-dance-poster.jpg'],
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
