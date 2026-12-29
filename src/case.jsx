import Trace from './trace';
import DesktopWindow from './window';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  RotateCcw,
  WifiOff,
  Globe,
  Github,
  BookOpen,
  Check,
  Undo2,
  ShieldCheck,
  Radio,
  Link,
  AudioLines,
} from 'lucide-react';
import { projects, contact } from './profile';
const kg = (g) => (g / 1000).toFixed(2).replace(/0$/, '') + ' kg';
function Ledger() {
  const [log, write] = useState([]);
  const [unit, set] = useState(500);
  const remaining = 3000 + log.reduce((a, b) => a + b, 0);
  const stack = [];
  for (const movement of log) {
    if (movement < 0) stack.push(-movement);
    else stack.pop();
  }
  return (
    <>
      <div className="demo-head">
        <span>Gram flour · Besan</span>
        <span>
          <WifiOff />
          Offline
        </span>
      </div>
      <output>{kg(remaining)} in stock</output>
      <div className="demo-row">
        <div className="demo-buttons">
          <label>
            Sale size{' '}
            <select value={unit} onChange={(e) => set(Number(e.target.value))}>
              {[250, 500, 1000].map((u) => (
                <option key={u} value={u}>
                  {u} g
                </option>
              ))}
            </select>
          </label>
          <button
            disabled={unit > remaining}
            onClick={() => write([...log, -unit])}
          >
            Sell
          </button>
          <button
            disabled={!stack.length}
            onClick={() => write([...log, stack[stack.length - 1]])}
          >
            <Undo2 />
            Undo
          </button>
        </div>
        <p aria-live="polite">
          {remaining === 0
            ? 'Sold out. Undo a sale to put it back in stock.'
            : remaining < unit
              ? 'Too little stock. Choose a smaller sale or undo.'
              : !log.length
                ? 'Opening count of 3 kg. Try a sale.'
                : log.at(-1) > 0
                  ? 'Undo saved a reversal. The original sale stays in the ledger.'
                  : 'The balance changed locally. This sale needed no network request.'}
        </p>
      </div>
      <div className="event-log">
        <span>Opening count +3 kg</span>
        {log.slice(-4).map((u, i) => (
          <span key={i}>
            {u < 0 ? 'Sale −' : 'Undo +'}
            {Math.abs(u)} g
          </span>
        ))}
      </div>
      <Trace
        id="muneemji"
        readings={[
          log.length
            ? (log.at(-1) < 0 ? 'Sold ' : 'Restored ') +
              Math.abs(log.at(-1)) +
              ' g'
            : 'Opening stock · 3,000 g',
          'Movements · ' +
            log.length +
            ' / Reversals · ' +
            log.filter((x) => x > 0).length,
          '3,000 g − ' +
            (3000 - remaining) +
            ' g = ' +
            remaining.toLocaleString('en-IN') +
            ' g',
        ]}
      />
    </>
  );
}
function Payments() {
  const [replays, set] = useState(0);
  return (
    <>
      <div className="demo-head">
        <span>Invoice INV-1039</span>
        <span>
          <ShieldCheck />
          Simulated
        </span>
      </div>
      <output>₹799 {replays ? 'recovered' : 'outstanding'}</output>
      <div className="demo-buttons">
        <button onClick={() => set((n) => n + 1)}>
          {replays ? 'Replay notification' : 'Record payment'}
        </button>
        <button onClick={() => set((n) => n + 10)} disabled={!replays}>
          Replay 10 times
        </button>
      </div>
      <p aria-live="polite">
        {replays > 1
          ? 'Ignored ' +
            (replays - 1) +
            ' duplicate' +
            (replays > 2 ? 's' : '') +
            '. Only the first notification changed the balance.'
          : replays === 1
            ? 'Payment recorded once. Now send the very same event again.'
            : 'A renewal failed. The merchant receives a payment confirmation.'}
      </p>
      <div className="event-log">
        <span>Received {replays}</span>
        <span>Settlements {replays ? 1 : 0}</span>
        <span>Outstanding ₹{replays ? 0 : 799}</span>
      </div>
      <Trace
        id="revguard"
        readings={[
          'INV-1039 · Deliveries ' + replays,
          'Unique · ' +
            (replays ? 1 : 0) +
            ' / Duplicates · ' +
            Math.max(0, replays - 1),
          '₹' +
            (replays ? 799 : 0) +
            ' recovered · ₹' +
            (replays ? 0 : 799) +
            ' outstanding',
        ]}
      />
    </>
  );
}
function Hotel() {
  const [room, setRoom] = useState(204);
  const [floor, update] = useState({
    202: 'Safe',
    203: 'Pending',
    204: 'Pending',
  });
  const rooms = Object.entries(floor);
  const help = rooms.filter(([, s]) => s === 'Needs help').map(([n]) => n);
  const safe = rooms.filter(([, s]) => s === 'Safe').length;
  return (
    <>
      <div className="demo-head">
        <span>Floor 2 · Guest replies</span>
        <span>
          <Radio />
          Sample board
        </span>
      </div>
      <div className="rooms">
        {rooms.map(([n, state]) => (
          <button
            key={n}
            className={
              'room ' +
              (state === 'Safe'
                ? 'safe'
                : state === 'Pending'
                  ? 'pending'
                  : 'help')
            }
            aria-pressed={Number(n) === room}
            onClick={() => setRoom(Number(n))}
          >
            <b>{n}</b>
            {state}
          </button>
        ))}
      </div>
      <div className="demo-buttons">
        <span>Room {room}</span>
        {['Safe', 'Needs help'].map((k, i) => (
          <button
            key={k}
            disabled={floor[room] === k}
            onClick={() => update({ ...floor, [room]: k })}
          >
            {i ? 'I need help' : 'I’m safe'}
          </button>
        ))}
      </div>
      <p role="status">
        {safe} of 3 safe.{' '}
        {help.length
          ? 'Staff follow-up for ' + help.join(', ') + '.'
          : safe === 3
            ? 'All rooms have replied.'
            : safe === 2
              ? 'Awaiting one more reply.'
              : 'Awaiting ' + (3 - safe) + ' more replies.'}{' '}
        No alerts are sent.
      </p>
      <Trace
        id="crisis-os"
        readings={[
          'Room ' + room + ' · ' + floor[room],
          safe +
            ' safe · ' +
            (rooms.length - safe - help.length) +
            ' pending · ' +
            'help requested ' +
            help.length,
          help.length
            ? 'Follow up · ' + help.join(', ')
            : 'No requests for help',
        ]}
      />
    </>
  );
}
function Sound() {
  const [sample, set] = useState(0);
  return (
    <>
      <div className="demo-head">
        <span>Speech patterns</span>
        <span>
          <AudioLines />
          Illustration
        </span>
      </div>
      <svg
        className="wave-demo"
        viewBox="0 0 480 72"
        role="img"
        aria-label={
          sample
            ? 'A smooth, repeating envelope'
            : 'A waveform with varied spacing and pauses'
        }
      >
        {Array.from({ length: 120 }, (_, i) => {
          const peak = sample
            ? Math.abs(Math.sin(i * 0.093))
            : Math.abs(Math.sin(i * 0.106) * Math.cos(i * 0.08));
          const h =
            2 + (sample ? 28 * peak : 34 * peak * Math.abs(Math.cos(i * 1.75)));
          return (
            <path
              key={i}
              d={'M' + (2 + i * 4) + ' ' + (36 - h) + 'v' + h * 2}
              stroke={sample ? '#4b37da' : '#171717'}
              strokeWidth="2.7"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <div className="demo-buttons">
        {['Sample A', 'Sample B'].map((s, i) => (
          <button key={i} onClick={() => set(i)} aria-pressed={sample === i}>
            {s}
          </button>
        ))}
      </div>
      <p role="status">
        {sample
          ? 'The peaks repeat at regular intervals.'
          : 'The peaks vary in height and spacing.'}{' '}
        These are illustrations. A waveform alone cannot establish who or what
        produced a voice.
      </p>
      <Trace
        id="voiceguard"
        readings={[
          sample ? 'Sample B · repeating peaks' : 'Sample A · uneven peaks',
          'Illustration only · no model request',
          'No prediction for this drawing',
        ]}
      />
    </>
  );
}
const demos = {
  muneemji: Ledger,
  revguard: Payments,
  'crisis-os': Hotel,
  voiceguard: Sound,
};
function Share() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(''), 3200);
    return () => clearTimeout(t);
  }, [message]);
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setMessage('Copied!');
    } catch {
      setMessage('Select URL');
    }
  }
  return (
    <>
      <button className="copy-case" onClick={share} aria-live="polite">
        {message === 'Copied!' ? <Check /> : <Link />}
        {message || 'Copy link'}
      </button>
      {message === 'Select URL' && (
        <input
          className="share-fallback"
          aria-label="Case study link"
          value={location.href}
          readOnly
          autoFocus
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}
export default function Case({ p, choose }) {
  const [reset, set] = useState(0);
  const pane = useRef();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const Demo = demos[p.id],
    repo = contact.github + '/' + p.repo;
  const link = p.source.startsWith('http') ? p.source : repo + '/' + p.source;
  useEffect(() => {
    pane.current.scrollTop = 0;
  }, [p]);
  return (
    <DesktopWindow
      style={{ '--tint': p.tint }}
      title={
        <>
          {p.name} <span>/ {p.type}</span>
        </>
      }
    >
      <article className="case-scroll" ref={pane}>
        <div className="case-lead">
          <p className="small">{p.role}</p>
          <h3>{p.question}</h3>
          <Dialog.Description>{p.problem}</Dialog.Description>
          <div className="code-links">
            <a href={p.live} target="_blank" rel="noopener">
              <Globe />
              {p.liveLabel}
            </a>
            <a href={repo} target="_blank" rel="noopener">
              <Github />
              Source code
            </a>
            <a href={link} target="_blank" rel="noopener">
              <BookOpen />
              {p.sourceLabel}
            </a>
            <Share key={p.id} />
          </div>
        </div>
        <div className="try">
          <div className="try-top">
            <strong>{p.play}</strong>
            <button onClick={() => set((r) => r + 1)}>
              <RotateCcw />
              Reset
            </button>
          </div>
          <div className="demo">
            <Demo key={p.id + reset} />
          </div>
          <span className="demo-note">
            Interactive example · Sample data stays in this tab
          </span>
        </div>
        <div className="evidence">
          <strong>{p.proof}</strong>
          <div>
            <b>{p.proofLabel}</b>
            <p>{p.evidence}</p>
          </div>
        </div>
        <h4>How I built it</h4>
        <p>{p.decision}</p>
        <p>{p.tradeoff}</p>
        <div className="stack">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {p.shot && (
          <img alt={p.alt} src={p.shot} className="shot" loading="lazy" />
        )}
        <div className="next-disk">
          <span>Next project</span>
          <button className="pill ink" onClick={() => choose(next)}>
            <next.icon />
            {next.name}
          </button>
        </div>
      </article>
    </DesktopWindow>
  );
}
