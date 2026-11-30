'use client';

import { useEffect, useState } from 'react';
import { wedding } from '@/lib/wedding';

const START = new Date(wedding.muhurtham.startsAt).getTime();
const DAY_END = new Date(wedding.muhurtham.dayEndsAt).getTime();
const DAY_START = DAY_END - 24 * 60 * 60 * 1000;

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown() {
  const [now, setNow] = useState(null); // null until mounted, avoids hydration mismatch

  useEffect(() => {
    let timeout;
    const tick = () => {
      setNow(Date.now());
      timeout = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  if (now !== null && now >= START) {
    const after = now >= DAY_END;
    return (
      <div className="countdown__celebrate" role="status">
        <p className="countdown__script">{after ? 'Happily married' : 'The auspicious day is here'}</p>
        <p className="countdown__note">
          {after
            ? `${wedding.shortNames} were wed on ${wedding.date.long}. Thank you for your love and blessings.`
            : `${wedding.shortNames} begin their journey together today. Thank you for your blessings.`}
        </p>
      </div>
    );
  }

  const parts = now === null ? null : split(START - now);
  const isToday = now !== null && now >= DAY_START;
  const units = [
    ['days', 'Days'],
    ['hours', 'Hours'],
    ['minutes', 'Minutes'],
    ['seconds', 'Seconds'],
  ];

  return (
    <div className="countdown__live">
      <p className="countdown__script">{isToday ? 'The wedding is today' : 'Counting the moments'}</p>
      <div
        className="countdown__grid"
        role="timer"
        aria-label={
          parts
            ? `${parts.days} days, ${parts.hours} hours and ${parts.minutes} minutes until the muhurtham`
            : 'Countdown to the muhurtham'
        }
      >
        {units.map(([key, label], i) => (
          <div className="countdown__unit" key={key} aria-hidden="true">
            {i > 0 && <span className="countdown__sep" />}
            <span className="countdown__num">
              {parts ? (key === 'days' ? parts.days : pad(parts[key])) : '––'}
            </span>
            <span className="countdown__label">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown__note">
        until the muhurtham at <span className="nowrap">{wedding.muhurtham.start},</span>{' '}
        <span className="nowrap">{wedding.date.long}</span>
      </p>
    </div>
  );
}
