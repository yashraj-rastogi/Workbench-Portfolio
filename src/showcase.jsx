import { videos } from './videos';
import { useState } from 'react';
import { ArrowDown, Maximize2 } from 'lucide-react';
const flows = {
  muneemji: [
    'Sale in grams',
    'IndexedDB movement ledger',
    'Updated stock balance',
  ],
  revguard: [
    'Payment webhook',
    'Firestore event ID check',
    'Invoice recovery case',
  ],
  'crisis-os': [
    'Guest room response',
    'Firestore listener',
    'Manager’s floor view',
  ],
  medeasy: [
    'User approves a note',
    'MedSaathi checks memory consent',
    'Meko retrieves the note for the next chat',
  ],
};
const frames = {
  muneemji: [
    ['Home', 'Start a sale or check stock.'],
    ['Sale', 'Pick a product and quantity.'],
    ['Stock', 'Check the remaining quantity.'],
    ['Reorder', 'Review low-stock items.'],
  ],
  revguard: [
    ['Overview', 'Compare outstanding and recovered amounts.'],
    ['Cases', 'Inspect the invoice and its recovery status.'],
  ],
};
export default function Showcase({ p }) {
  const [index, pick] = useState(0);
  const slides = frames[p.id];
  const clip = videos[p.id];
  const [duration, setDuration] = useState('');
  return (
    <>
      <details
        className="reel"
        onToggle={(e) => {
          if (!e.currentTarget.open)
            e.currentTarget.querySelector('video').pause();
        }}
      >
        <summary>▶ Watch the demo{duration}</summary>
        <video
          controls
          playsInline
          preload="none"
          onLoadedMetadata={({ currentTarget }) => {
            const seconds = Math.round(currentTarget.duration);
            if (Number.isFinite(seconds))
              setDuration(
                ' · ' +
                  Math.floor(seconds / 60) +
                  ':' +
                  String(seconds % 60).padStart(2, '0'),
              );
          }}
          aria-label={p.name + ' sample walkthrough'}
          src={clip}
          poster={p.id === 'crisis-os' ? 'assets/crisis-os.webp' : undefined}
        />
        <p>Try it yourself above. {p.play}</p>
        <a href={clip} download>
          Download clip
        </a>
      </details>
      {slides && (
        <section className="product-view">
          <h4>Product tour</h4>
          <div className="tour-buttons">
            {slides.map(([name], i) => (
              <button
                key={name}
                aria-pressed={i === index}
                onClick={() => pick(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <a
            className={'crop ' + p.id}
            href={p.shot}
            target="_blank"
            rel="noopener"
            aria-label="Open full screenshot"
          >
            <img
              src={p.shot}
              alt={p.alt}
              loading="lazy"
              style={{
                objectPosition:
                  p.id === 'muneemji'
                    ? (index * 100) / 3 + '% center'
                    : 'center ' + index * 100 + '%',
              }}
            />
            <Maximize2 size={28} />
          </a>
          <p aria-live="polite">{slides[index][1]}</p>
        </section>
      )}
      <h4>System flow</h4>
      <ol className="system-flow">
        {flows[p.id].map((step, i) => (
          <li key={step}>
            {i > 0 && <ArrowDown size={16} aria-hidden="true" />}
            <span>
              <b>0{i + 1}</b>
              {step}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
