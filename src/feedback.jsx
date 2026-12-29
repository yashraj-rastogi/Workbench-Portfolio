import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Short filtered noise impulses. Each part is [delay, length, frequency, gain].
const patterns = {
  key: [
    [0, 0.035, 1020, 0.22],
    [0.038, 0.022, 2450, 0.09],
  ],
  switch: [
    [0, 0.024, 2650, 0.14],
    [0.024, 0.055, 710, 0.29],
  ],
  drive: [
    [0, 0.09, 480, 0.25],
    [0.078, 0.023, 1750, 0.2],
    [0.12, 0.065, 860, 0.19],
  ],
  paper: [
    [0, 0.14, 2750, 0.055],
    [0.12, 0.075, 1250, 0.12],
  ],
  print: [
    [0, 0.08, 740, 0.2],
    ...Array.from({ length: 7 }, (_, i) => [
      0.08 + i * 0.051,
      0.05,
      1450,
      0.12,
    ]),
    [0.47, 0.06, 660, 0.2],
  ],
};
let context;
function stop() {
  const current = context;
  context = null;
  current?.close().catch(() => {});
}
function play(name) {
  if (!context || context.state === 'closed') return;
  const now = context.currentTime;
  const rate = context.sampleRate;
  for (const [delay, length, frequency, gain] of patterns[name]) {
    const buffer = context.createBuffer(1, Math.ceil(length * rate), rate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      samples[i] =
        (Math.random() * 2 - 1) * gain * Math.exp((-5 * i) / samples.length);
    }
    const node = context.createBufferSource();
    node.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = 1.25;
    node.connect(filter).connect(context.destination);
    node.start(now + delay);
  }
}

export function driveClick() {
  play('drive');
}

function interact(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest('.printer-link')) play('print');
  else if (target.closest('.portrait,.Folders button')) play('paper');
  else if (target.closest('.desk-lamp,.power-key,.Tapes button,.on-key'))
    play('switch');
  else if (
    target.closest(
      '.key,.hardware a,.skill,.screen,.handwrite,.seg button,.switcher button,.titlebar button,.demo-buttons button,.rooms button,.trace button,.lab-actions button',
    )
  )
    play('key');
}

export function SoundSwitch() {
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    document.addEventListener('click', interact, true);
    return () => {
      document.removeEventListener('click', interact, true);
      stop();
    };
  }, [enabled]);
  async function toggle() {
    if (enabled) {
      stop();
      setEnabled(false);
      return;
    }
    let current;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      current = new Audio();
      context = current;
      setEnabled(true);
      await current.resume();
      if (current === context) play('switch');
    } catch {
      if (current && current !== context) return;
      setEnabled(false);
      setFailed(true);
      stop();
    }
  }
  const Icon = enabled ? Volume2 : VolumeX;
  const label = failed
    ? 'Sound unavailable'
    : 'Sound ' + (enabled ? 'on' : 'off');
  return (
    <button
      type="button"
      className="sound"
      disabled={failed}
      aria-label={failed ? label : 'Mechanical sounds'}
      title={label}
      aria-pressed={enabled}
      onClick={toggle}
    >
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
