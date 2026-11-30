import { wedding } from './wedding';

const CRLF = '\r\n';

/** "2026-12-13T11:15:00+05:30" -> "20261213T111500" (wall-clock time in IST) */
function localStamp(iso) {
  return iso.slice(0, 19).replace(/[-:]/g, '');
}

/** Date -> "20261213T054500Z" */
function utcStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/** Escape TEXT values per RFC 5545 §3.3.11 */
function esc(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

/** Fold content lines longer than 75 octets (RFC 5545 §3.1), UTF-8 safe. */
function fold(line) {
  const enc = new TextEncoder();
  const out = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + size > limit) {
      out.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join(CRLF + ' ');
}

// Plain ASCII apostrophes keep older calendar apps (e.g. desktop Outlook) happy.
const plain = (s) => s.replace(/[‘’]/g, "'");

function eventTitle() {
  const [a, b] = wedding.partners;
  return `Wedding of ${a.name} & ${b.name}`;
}

function eventDetails() {
  const { venue, muhurtham } = wedding;
  return [
    `Muhurtham between ${muhurtham.start} and ${muhurtham.end} (IST).`,
    `Venue: ${plain(venue.name)}, ${venue.locality}`,
    `Google Maps: ${venue.mapsUrl}`,
  ].join('\n');
}

export function buildIcs() {
  const { venue, muhurtham, timezone } = wedding;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Amal and Mrudula//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${timezone}`,
    `X-LIC-LOCATION:${timezone}`,
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:amal-mrudula-wedding-${localStamp(muhurtham.startsAt)}@wedding-invitation`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART;TZID=${timezone}:${localStamp(muhurtham.startsAt)}`,
    `DTEND;TZID=${timezone}:${localStamp(muhurtham.endsAt)}`,
    `SUMMARY:${esc(eventTitle())}`,
    `LOCATION:${esc(`${plain(venue.name)}, ${venue.locality}`)}`,
    `GEO:${venue.latitude};${venue.longitude}`,
    `DESCRIPTION:${esc(eventDetails())}`,
    `URL:${venue.mapsUrl}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join(CRLF) + CRLF;
}

/** Google Calendar "create event" link — handy on Android, where .ics import is clumsy. */
export function googleCalendarUrl() {
  const { venue, muhurtham, timezone } = wedding;
  const start = utcStamp(new Date(muhurtham.startsAt));
  const end = utcStamp(new Date(muhurtham.endsAt));
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: eventTitle(),
    dates: `${start}/${end}`,
    ctz: timezone,
    details: eventDetails(),
    location: `${plain(venue.name)}, ${venue.locality}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
