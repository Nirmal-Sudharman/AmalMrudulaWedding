import fs from 'node:fs';
import path from 'node:path';
import InvitationShell from '@/components/InvitationShell';
import Countdown from '@/components/Countdown';
import Reveal from '@/components/Reveal';
import { Corner, Divider, Emblem, Finial, LotusBud } from '@/components/Ornaments';
import { googleCalendarUrl } from '@/lib/calendar';
import { wedding } from '@/lib/wedding';

function Family({ person }) {
  const [p1, p2] = person.parents;
  return (
    <div className="family">
      <p className="family__name">{person.name}</p>
      <p className="family__rel">{person.relation}</p>
      <p className="family__parents">
        <span className="nowrap">{p1}</span> <span className="family__and">&amp;</span>{' '}
        <span className="nowrap">{p2}</span>
      </p>
      <p className="family__house">{person.house}</p>
      <p className="family__addr">{person.address}</p>
    </div>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="btn__icon" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2.5a7 7 0 0 0-7 7c0 5.1 6.1 11.4 6.4 11.7a.8.8 0 0 0 1.2 0C12.9 20.9 19 14.6 19 9.5a7 7 0 0 0-7-7Zm0 9.7a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="btn__icon" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5ZM3.5 10h17M8 3.5v4M16 3.5v4M12 13v4M10 15h4"
      />
    </svg>
  );
}

export default function Home() {
  const [a, b] = wedding.partners;
  const { date, muhurtham, venue, closing } = wedding;
  // Checked at build time, so guests never request a file that isn't there.
  const hasMusicFile = fs.existsSync(path.join(process.cwd(), 'public', wedding.musicSrc));

  return (
    <InvitationShell hasMusicFile={hasMusicFile}>
      <div className="sheet">
        <span className="sheet__edge sheet__edge--left" aria-hidden="true" />
        <span className="sheet__edge sheet__edge--right" aria-hidden="true" />
        <div className="thoranam" aria-hidden="true" />

        {/* Opening */}
        <section className="hero" aria-labelledby="couple">
          <Reveal>
            <Emblem className="hero__emblem" />
          </Reveal>
          <Reveal as="p" className="hero__blessing" delay={120}>
            {wedding.blessing}
          </Reveal>
          <Reveal as="p" className="hero__message" delay={220}>
            {wedding.invitationMessage}
          </Reveal>
          <Reveal as="h2" id="couple" className="hero__names" delay={340}>
            <span className="hero__name">{a.name}</span>
            <span className="hero__amp">&amp;</span>
            <span className="hero__name">{b.name}</span>
          </Reveal>
        </section>

        <Divider />

        {/* Families */}
        <section className="families" aria-label="The families">
          <Reveal className="families__col">
            <Family person={a} />
          </Reveal>
          <div className="families__mid" aria-hidden="true">
            <span className="families__rule" />
            <LotusBud className="families__bud" />
            <span className="families__rule" />
          </div>
          <Reveal className="families__col" delay={150}>
            <Family person={b} />
          </Reveal>
        </section>

        <Divider />

        {/* Date & muhurtham */}
        <section className="when" aria-label="When">
          <Reveal as="p" className="when__intro">
            on the auspicious day of
          </Reveal>
          <Reveal className="when__date" delay={120}>
            <p className="sr-only">
              {date.weekday}, {date.long}
            </p>
            <div className="date" aria-hidden="true">
              <span className="date__side">{date.weekday}</span>
              <span className="date__day">{date.day}</span>
              <span className="date__side">{date.year}</span>
            </div>
            <p className="date__month" aria-hidden="true">
              {date.month}
            </p>
          </Reveal>
          <Reveal className="muhurtham" delay={240}>
            <Finial className="muhurtham__flame" />
            <p className="muhurtham__label">Muhurtham</p>
            <p className="muhurtham__time">
              between <span className="nowrap">{muhurtham.start}</span> and{' '}
              <span className="nowrap">{muhurtham.end}</span>
            </p>
          </Reveal>
        </section>

        {/* Countdown */}
        <section className="countdown" aria-label="Countdown to the wedding">
          <Reveal>
            <Countdown />
          </Reveal>
        </section>

        {/* Venue */}
        <section className="venue" aria-labelledby="venue-name">
          <Reveal className="arch">
            <Finial className="arch__finial" />
            <p className="venue__intro">We look forward to welcoming you at</p>
            <h3 id="venue-name" className="venue__name">
              {venue.name}
            </h3>
            <p className="venue__place">
              {venue.locality}, {venue.region}
            </p>
            <div className="venue__actions">
              <a
                className="btn btn--solid"
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon />
                <span>Navigate to Wedding</span>
              </a>
              <a className="btn btn--line" href={`/${wedding.calendarFileName}`}>
                <CalendarIcon />
                <span>Add to Calendar</span>
              </a>
              <a
                className="text-link"
                href={googleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                or add to Google Calendar
              </a>
            </div>
          </Reveal>
        </section>

        {/* Closing */}
        <section className="closing" aria-label="With love">
          <Reveal className="closing__frame">
            <Corner className="corner--tl" />
            <Corner className="corner--tr" />
            <Corner className="corner--bl" />
            <Corner className="corner--br" />
            <Emblem className="closing__emblem" />
            <p className="closing__line">{closing.line}</p>
            <p className="closing__signoff">{closing.signOff}</p>
            <p className="closing__names">
              {closing.names.split('&').map((part, i) => (
                <span key={i}>
                  {i > 0 && <span className="closing__amp">&amp;</span>}
                  {part.trim()}
                </span>
              ))}
            </p>
            <p className="closing__families">{closing.families}</p>
          </Reveal>
        </section>

        <footer className="footer">
          <p>
            {wedding.shortNames} · {date.numeric}
          </p>
        </footer>
      </div>
    </InvitationShell>
  );
}
