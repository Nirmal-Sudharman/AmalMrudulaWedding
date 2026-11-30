/* Hand-built SVG ornaments. All use currentColor so they inherit the gold tone of their context. */

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);
const DOTS = Array.from({ length: 48 }, (_, i) => i * 7.5);

/** Lotus mandala cradling a lit nilavilakku-style flame. */
export function Emblem({ className = '' }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={`emblem ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" className="emblem__lines">
        <circle r="95" strokeWidth="0.9" pathLength="1" />
        <circle r="89" strokeWidth="0.5" opacity="0.7" pathLength="1" />
        {PETALS.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path
              d="M0 -40 C 11 -50 13 -63 0 -77 C -13 -63 -11 -50 0 -40 Z"
              strokeWidth="1.1"
              strokeLinejoin="round"
              pathLength="1"
            />
            <path d="M0 -47 L0 -69" strokeWidth="0.6" opacity="0.65" pathLength="1" />
          </g>
        ))}
        <circle r="36" strokeWidth="1.1" pathLength="1" />
        <circle r="31" strokeWidth="0.5" opacity="0.7" pathLength="1" />
      </g>
      <g fill="currentColor" className="emblem__fills">
        {DOTS.map((a) => (
          <circle key={a} r="1.25" cy="-83" transform={`rotate(${a})`} />
        ))}
        {PETALS.map((a) => (
          <path
            key={a}
            transform={`rotate(${a + 15})`}
            d="M0 -41 C 6 -47 7 -55 0 -64 C -7 -55 -6 -47 0 -41 Z"
            opacity="0.4"
          />
        ))}
        <g className="emblem__flame">
          <path d="M0 -25 C 7.5 -15 9.5 -6 0 2.5 C -9.5 -6 -7.5 -15 0 -25 Z" />
        </g>
        <path d="M0 2.5 L0 6" stroke="currentColor" strokeWidth="1" />
        <path d="M-16 7 Q 0 21 16 7 L 13 6 Q 0 14 -13 6 Z" />
        <path d="M-2.5 14 L2.5 14 L4.5 23 L-4.5 23 Z" />
        <path d="M-11 25.5 Q 0 21.5 11 25.5 L 11 27.5 L -11 27.5 Z" />
      </g>
    </svg>
  );
}

/** Quarter-lotus corner flourish, drawn for the top-left corner; rotate for others. */
export function Corner({ className = '' }) {
  const fan = [12, 45, 78];
  return (
    <svg viewBox="0 0 100 100" className={`corner ${className}`} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M3 97 V3 H97" strokeWidth="1.1" />
        <path d="M9 64 V9 H64" strokeWidth="0.6" opacity="0.8" />
        {fan.map((a) => (
          <path
            key={a}
            transform={`translate(9 9) rotate(${a - 90})`}
            d="M0 7 C 6.5 13 7.5 23 0 33 C -7.5 23 -6.5 13 0 7 Z"
            strokeWidth="0.9"
          />
        ))}
        <path d="M30 52 C 40 58 52 54 54 44 C 55 38 49 35 46 40" strokeWidth="0.8" />
        <path d="M52 30 C 58 40 54 52 44 54 C 38 55 35 49 40 46" strokeWidth="0.8" />
      </g>
      <g fill="currentColor">
        <circle cx="72" cy="9" r="1.6" />
        <circle cx="80" cy="9" r="1.1" />
        <circle cx="87" cy="9" r="0.7" />
        <circle cx="9" cy="72" r="1.6" />
        <circle cx="9" cy="80" r="1.1" />
        <circle cx="9" cy="87" r="0.7" />
        <path d="M58 58 l3.5 -3.5 l3.5 3.5 l-3.5 3.5 Z" />
      </g>
    </svg>
  );
}

/** Small three-petal lotus bud. */
export function LotusBud({ className = '' }) {
  return (
    <svg viewBox="0 0 40 24" className={`lotus-bud ${className}`} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M20 1 C 24.5 6 24.5 13 20 21 C 15.5 13 15.5 6 20 1 Z" />
        <path d="M20 21 C 13 19.5 8.5 14.5 7 8.5 C 12.5 9.5 17 14 20 21 Z" opacity="0.75" />
        <path d="M20 21 C 27 19.5 31.5 14.5 33 8.5 C 27.5 9.5 23 14 20 21 Z" opacity="0.75" />
        <path d="M10 23 H30" stroke="currentColor" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/** Ornamental rule: fading lines either side of a lotus bud and diamonds. */
export function Divider({ className = '' }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span className="divider__line" />
      <svg viewBox="0 0 96 24" className="divider__motif" focusable="false">
        <g fill="currentColor">
          <circle cx="5" cy="12" r="1.4" />
          <path d="M17 12 l4 -4 l4 4 l-4 4 Z" />
          <path d="M48 2 C 52.5 7 52.5 14 48 22 C 43.5 14 43.5 7 48 2 Z" />
          <path d="M48 22 C 41 20.5 36.5 15.5 35 9.5 C 40.5 10.5 45 15 48 22 Z" opacity="0.75" />
          <path d="M48 22 C 55 20.5 59.5 15.5 61 9.5 C 55.5 10.5 51 15 48 22 Z" opacity="0.75" />
          <path d="M71 12 l4 -4 l4 4 l-4 4 Z" />
          <circle cx="91" cy="12" r="1.4" />
        </g>
      </svg>
      <span className="divider__line" />
    </div>
  );
}

/** Lamp-flame finial that crowns the arches. */
export function Finial({ className = '' }) {
  return (
    <svg viewBox="0 0 60 60" className={`finial ${className}`} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path className="emblem__flame" d="M30 4 C 36 13 38 21 30 29 C 22 21 24 13 30 4 Z" />
        <path d="M30 29 L30 32" stroke="currentColor" strokeWidth="1" />
        <path d="M14 33 Q 30 47 46 33 L 43 32 Q 30 40 17 32 Z" />
        <path d="M27.5 41 L32.5 41 L34.5 51 L25.5 51 Z" />
        <path d="M19 54 Q 30 50 41 54 L 41 56 L 19 56 Z" />
      </g>
    </svg>
  );
}
