/**
 * Every wedding detail shown on the site lives in this one file.
 * Change a value here, push to GitHub, and Vercel redeploys automatically.
 *
 * Times are written with the +05:30 offset (Indian Standard Time, Asia/Kolkata)
 * so the countdown and calendar file are correct for guests in any timezone.
 */
export const wedding = {
  siteTitle: 'Amal & Mrudula | Wedding Invitation',
  siteDescription:
    'With the blessings of our families, we invite you to celebrate our wedding. Join us on 13 December 2026.',

  kicker: 'Together with their families',
  blessing: 'Shubha Vivaham',
  invitationMessage:
    'With the blessings of our families, we joyfully invite you to join us as we begin our journey together.',

  shortNames: 'Amal & Mrudula',

  partners: [
    {
      name: 'Amal O S',
      relation: 'son of',
      parents: ['Subramanyan O R', 'Seema P'],
      house: 'Ethal House',
      address: 'Susheela Garrage Road, Thottada, Kannur',
    },
    {
      name: 'Mrudula C',
      relation: 'daughter of',
      parents: ['Aravindakshan K V', 'Vidya C'],
      house: 'Kaippayal Valappil House',
      address: 'Cheleri, Kannur',
    },
  ],

  date: {
    weekday: 'Sunday',
    day: '13',
    month: 'December',
    year: '2026',
    long: '13 December 2026',
    numeric: '13 · 12 · 2026',
  },

  muhurtham: {
    start: '11:15 AM',
    end: '11:45 AM',
    startsAt: '2026-12-13T11:15:00+05:30',
    endsAt: '2026-12-13T11:45:00+05:30',
    // Midnight IST at the end of the wedding day; after this the site says "thank you".
    dayEndsAt: '2026-12-14T00:00:00+05:30',
  },

  timezone: 'Asia/Kolkata',

  venue: {
    name: 'Bride’s Residency',
    locality: 'Kannur',
    region: 'Kerala',
    mapsUrl: 'https://maps.google.com/?q=11.950235,75.409691',
    latitude: 11.950235,
    longitude: 75.409691,
  },

  closing: {
    line: 'Your presence and blessings mean the world to us.',
    signOff: 'With love,',
    names: 'Amal & Mrudula',
    families: 'and their families',
  },

  calendarFileName: 'amal-mrudula-wedding.ics',

  // Optional background music. Put a licensed / royalty-free MP3 at this path.
  // If the file is missing, a softly generated tanpura-style drone plays instead.
  musicSrc: '/audio/seetha-kalyana-vaibhogame--agam--arrival-of-the-ethereal--music-video.mp3',
};
