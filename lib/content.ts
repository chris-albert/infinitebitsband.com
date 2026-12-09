export type Track = {
  n: string;
  title: string;
  dur: string;
  seed: number;
  side: 'A' | 'B';
  soundcloudUrl?: string;
};

export type Show = {
  date: string;
  time?: string;
  venue: string;
  city: string;
  tix?: string;
  note?: string;
  url?: string;
};

export type Social = {
  name: string;
  handle: string;
  url: string;
  glyph: string;
};

export const BAND = {
  name: 'INFINITE BITS',
  tagline: 'algorithmic band · san francisco · ',
  origin: 'SAN FRANCISCO, CA',
  lp: {
    title: 'PHASES',
    subtitle: 'LP · 2026',
    cover: '/images/phases-cover.jpg',
    year: '2026',
    runtime: '39:02',
    tracks: [
      { n: '01', title: 'Phase 1: Overture',       dur: '0:56', seed: 1.1, side: 'A' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/phase-1-overture-1' },
      { n: '02', title: 'Robbin The Hood',         dur: '5:34', seed: 1.6, side: 'A' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/robbin-the-hood-2' },
      { n: '03', title: 'Dos Banditos',            dur: '5:15', seed: 2.1, side: 'A' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/dos-banditos-3' },
      { n: '04', title: 'Phase 2: Tune In',        dur: '0:19', seed: 2.4, side: 'A' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/phase-2-tune-in-4' },
      { n: '05', title: 'Cigarette For The Tree',  dur: '5:40', seed: 2.7, side: 'A' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/cigarette-for-the-tree-5' },
      { n: '06', title: 'Cave Of Forgotten',       dur: '4:09', seed: 3.1, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/cave-of-forgotten-dreams-6' },
      { n: '07', title: 'Phase 3: Reflections',    dur: '0:27', seed: 3.3, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/phase-3-reflections-7' },
      { n: '08', title: 'The Space In Between',    dur: '5:06', seed: 3.6, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/the-space-in-between-8' },
      { n: '09', title: 'Phase 4: Reckoning',      dur: '0:26', seed: 3.8, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/phase-4-reckoning-9' },
      { n: '10', title: 'Invariant',               dur: '6:05', seed: 4.1, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/invariant-10' },
      { n: '11', title: 'Night Terror',            dur: '5:05', seed: 4.5, side: 'B' as const, soundcloudUrl: 'https://soundcloud.com/infinite-bits/night-terror-11' },
    ] as Track[],
  },
  shows: {
    upcoming: [] as Show[],
    past: [
      { date: 'DEC 04 2026', venue: 'BOOM BOOM ROOM',     city: 'San Francisco, CA' },
      { date: 'OCT 14 2026', venue: 'KILOWATT',           city: 'San Francisco, CA' },
      { date: 'AUG 12 2025', venue: 'BOOM BOOM ROOM',     city: 'San Francisco, CA' },
      { date: 'JUN 14 2025', venue: 'NORTH BEACH FEST',   city: 'San Francisco, CA' },
      { date: 'MAR 06 2025', venue: 'BOTTOM OF THE HILL', city: 'San Francisco, CA' },
      { date: 'DEC 21 2024', venue: 'LIGHTRAIL STUDIOS',  city: 'San Francisco, CA' },
      { date: 'DEC 11 2024', venue: 'HOTEL UTAH',         city: 'San Francisco, CA' },
      { date: 'DEC 06 2024', venue: 'THE DUBLINER',       city: 'San Francisco, CA' },
      { date: 'SEP 21 2024', venue: 'IRELANDS 32',        city: 'San Francisco, CA' },
      { date: 'SEP 13 2024', venue: 'OCEAN ALE HOUSE',    city: 'San Francisco, CA' },
      { date: 'AUG 02 2024', venue: 'HOTEL UTAH',         city: 'San Francisco, CA' },
      { date: 'JUL 26 2024', venue: 'THE DUBLINER',       city: 'San Francisco, CA' },
      { date: 'JUN 07 2024', venue: 'OCEAN ALE HOUSE',    city: 'San Francisco, CA' },
      { date: 'APR 26 2024', venue: 'OCEAN ALE HOUSE',    city: 'San Francisco, CA' },
      { date: 'MAR 03 2024', venue: 'OCEAN ALE HOUSE',    city: 'San Francisco, CA' },
      { date: 'JUL 15 2023', venue: 'THE BISTRO',         city: 'Hayward, CA' },
      { date: 'MAY 20 2023', venue: 'MAGARIAN BASEMENT',  city: 'Alameda, CA' },
    ] as Show[],
  },
  socials: [
    { name: 'instagram',  handle: '@infinite_bits_band', url: 'https://www.instagram.com/infinite_bits_band/', glyph: 'IG' },
    { name: 'spotify',    handle: 'infinite bits',       url: 'https://open.spotify.com/album/5NZS1vqyGWnDUmdujgdP05', glyph: 'SP' },
    { name: 'bandcamp',   handle: 'infinitebits',        url: 'https://infinitebits.bandcamp.com/album/infinite-bits-ep', glyph: 'BC' },
    { name: 'soundcloud', handle: 'infinite-bits',       url: 'https://soundcloud.com/infinite-bits', glyph: 'SC' },
    { name: 'youtube',    handle: 'infinite bits',       url: 'https://www.youtube.com/channel/UCFdMVO3JBoVVtgP9l0r_eVA', glyph: 'YT' },
    { name: 'apple music', handle: 'infinite bits',     url: 'https://music.apple.com/us/artist/infinite-bits/1662474092', glyph: 'AM' },
  ] as Social[],
  booking: 'infinitebitsband@gmail.com',
  // Kit (kit.com) signup form. In Kit: Grow → Landing Pages & Forms → your form → Publish → HTML,
  // then copy the <form action="..."> URL here. The email input must be named email_address.
  newsletter: {
    action: 'https://app.kit.com/forms/10101494/subscriptions',
    emailField: 'email_address',
  },
} as const;

export const PALETTES: Record<string, string[]> = {
  cosmic:   ['#0a2540', '#1d4e89', '#2e8bc0', '#7ec8e3', '#f4a261', '#e76f51', '#c0392b'],
  spectrum: ['#9400D3', '#4B0082', '#0000FF', '#00FF00', '#FFFF00', '#FF7F00', '#FF0000'],
  cyan:     ['#003a4a', '#005f7a', '#0089b0', '#00b8e0', '#19d4ff', '#7fe8ff', '#c6f4ff'],
  amber:    ['#3a1a00', '#6a2f00', '#a85100', '#d97706', '#f59e0b', '#fcd34d', '#fff1c2'],
  mono:     ['#222', '#444', '#666', '#888', '#aaa', '#ccc', '#fff'],
};

export const PRESS = {
  shortBio:
    'Somewhere in-between space and time, two friends create a sound as one. Based in San Francisco, Infinite Bits, composed of Nick Magarian and Chris Albert, try to blend the many sounds of synthesizers and guitar in a live setting to make their own unique sound.',
  longBio: [
    'Somewhere in between space and time, two friends create a sound as one. Based in San Francisco, Infinite Bits is Nick Magarian and Chris Albert, a duo who blend the many sounds of synthesizers and guitar into something that belongs fully to neither.',
    'Nick and Chris have played in bands together for more than twelve years, a partnership that became the foundation of the project. Infinite Bits began in 2022 as a way to strip the idea down to two people and a wall of sound. The band released its first EP in 2023 and followed it in 2026 with the LP Phases, an 11-track, 39-minute album.',
    'That partnership shows on stage, where every part is played in the room. Every Infinite Bits set is 100% live, and the duo has become a regular on the Bay Area circuit, with 17 shows at venues and festivals including Bottom of the Hill, Hotel Utah, Kilowatt, The Dubliner, and North Beach Fest, most recently Boom Boom Room in San Francisco in December 2026.',
  ],
  forFansOf: ['Darkside', 'Weval', 'French 79', 'Kavinsky', 'Jimmy Whoo'],
  recentShows: [
    {
      date: 'DEC 04 2026', venue: 'BOOM BOOM ROOM', city: 'San Francisco, CA',
      blurb: 'With The Five Highs. Around 50 paid at the door and a full dance floor for most of the set.',
    },
    {
      date: 'OCT 14 2026', venue: 'KILOWATT', city: 'San Francisco, CA',
      blurb: 'Headlining release show for Phases, with The Five Highs and The Genie opening. Strong turnout and solid vinyl and T-shirt sales. Visual artist Shane Adams ran a light and laser show projected onto a mesh scrim in front of the band.',
    },
  ],
  photos: [
    { file: 'infinite-bits-live-1',   alt: 'Infinite Bits live at Kilowatt', w: 2048, h: 1542 },
    { file: 'infinite-bits-live-2',   alt: 'Chris Albert live at Boom Boom Room', w: 1538, h: 2048 },
    { file: 'infinite-bits-studio-2', alt: 'Infinite Bits in the studio', w: 4032, h: 3024 },
  ],
  stage: {
    plotPdf: '/press/infinite-bits-stage-plot.pdf',
    plotImg: '/press/infinite-bits-stage-plot.jpg',
    gear: [
      'Chris rack: ASM Hydrasynth, Eurorack, Fractal Axe-Fx III (guitar), vocal mic',
      'MicroNord rack: Korg microKORG, Nord Stage',
      'Moog / Jupiter-X rack: Moog Sub Phatty, Roland Jupiter-X',
      'A&H / TR-8S rack: Allen & Heath Qu-16 mixer, Roland TR-8S, MacBook (MIDI only, no audio)',
    ],
    toHouse: 'One stereo XLR pair (Qu-16 Main L/R, balanced line level) to FOH. Everything is pre-mixed on stage. No phantom power needed.',
    power: 'One 110–120V power drop, upstage centre, next to the A&H rack.',
    notNeeded: 'No monitor wedges or monitor mixes (we run our own IEMs off the Qu-16). No house mics, DIs, or instrument inputs; we bring our own vocal mic.',
    live: 'Every sound is played in the room. Nothing is sampled or backed. The MacBook carries no audio: it sequences the drums, sends program changes and some sequencing to the synths over MIDI, and runs our loopers and lighting.',
    setLength: '45 to 90 minutes.',
    changeover: '15 minutes. Racks are built and wired offstage before we go on.',
  },
  // Add YouTube video IDs here (the part after v= or /shorts/ in the URL) and they will show up on /press.
  videos: [
    { id: 'apqB0PZIWvM', title: 'Infinite Bits live', vertical: true },
  ] as { id: string; title: string; vertical?: boolean }[],
} as const;
