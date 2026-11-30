'use client';

import { wedding } from '@/lib/wedding';
import { Corner, Divider, Emblem, LotusBud } from './Ornaments';

function CoverArt() {
  return (
    <div className="cover-art">
      <div className="cover-art__frame">
        <Corner className="corner--tl" />
        <Corner className="corner--tr" />
        <Corner className="corner--bl" />
        <Corner className="corner--br" />
        <LotusBud className="cover-art__bud cover-art__bud--top" />
        <LotusBud className="cover-art__bud cover-art__bud--bottom" />
      </div>
      <div className="cover-art__arch" />
    </div>
  );
}

export default function Cover({ phase, onOpen }) {
  const [a, b] = wedding.partners;
  return (
    <div
      className="cover"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-names"
    >
      <div className="cover__doors" aria-hidden="true">
        <div className="door door--left">
          <div className="door__face">
            <CoverArt />
          </div>
        </div>
        <div className="door door--right">
          <div className="door__face">
            <CoverArt />
          </div>
        </div>
      </div>

      <div className="cover__content">
        <Emblem className="cover__emblem" />
        <p className="cover__kicker">{wedding.kicker}</p>
        <h1 id="cover-names" className="cover__names">
          <span className="cover__name">{a.name}</span>
          <span className="cover__amp">&amp;</span>
          <span className="cover__name">{b.name}</span>
        </h1>
        <Divider className="cover__divider" />
        <p className="cover__date">{wedding.date.long}</p>
        <button type="button" className="btn-open" onClick={onOpen} disabled={phase !== 'cover'}>
          <span>Open Invitation</span>
        </button>
      </div>
    </div>
  );
}
