'use client';

export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-toggle ${playing ? 'is-playing' : ''}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Pause music' : 'Play music'}
    >
      <span className="music-toggle__bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <svg className="music-toggle__note" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M9 17.5V6.2l10-2.2v11.2a2.8 2.8 0 1 1-1.6-2.5V7.9L10.6 9.4v8.1A2.8 2.8 0 1 1 9 15z"
        />
      </svg>
    </button>
  );
}
