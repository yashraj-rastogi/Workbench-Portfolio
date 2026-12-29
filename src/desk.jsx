import { useState } from 'react';
import {
  FolderOpen,
  CassetteTape,
  List,
  ShoppingBasket,
  GraduationCap,
  AudioLines,
  Scale,
  CalendarCheck,
  ArrowUpRight,
  Github,
  Globe,
  Trophy,
  Search,
  Save,
} from 'lucide-react';
import { extras } from './profile';
const icons = [ShoppingBasket, GraduationCap, AudioLines, Scale, CalendarCheck];
const colors = ['#ffcb55', '#7db4ff', '#82d9b4', '#c6aeff', '#ff9983'];
const notes = [
  'A shopper scans a basket and gets an itemized bill. The shopkeeper can ask about sales in Hindi, Hinglish or English.',
  'Students collect academic records in one place. Faculty can review achievements before they appear in institutional reports.',
  'A speech classifier pairs its prediction with an explanation of acoustic features. VoiceGuard placed fifth at the India AI Impact Buildathon.',
  'A reader can understand a government notice in Hindi or English, identify the next step and draft an RTI request.',
  'I built this personal study planner so friends could agree on a goal and check in with each other.',
];
export function Desktop({ find, hide }) {
  return (
    <div
      className="screen desktop-menu"
      role="group"
      aria-label="Desktop shortcuts"
    >
      {[
        [Save, 'Work', 'work'],
        [FolderOpen, 'Desk', 'desk'],
        [Trophy, 'Awards', 'awards'],
      ].map(([Icon, name, id]) => (
        <a href={'#' + id} key={id} onClick={hide}>
          <Icon />
          {name}
        </a>
      ))}
      <button onClick={find}>
        <Search />
        Find
      </button>
      <span className="scan" />
    </div>
  );
}
export function Desk({ active = 0, set }) {
  const [mode, setMode] = useState('Folders');
  const [name, , tag, url] = extras[active],
    Icon = icons[active];
  return (
    <section className="second" id="desk">
      <div className="bar">
        <h3>More from my desk</h3>
        <div className="switcher" role="group" aria-label="Project style">
          {[
            [FolderOpen, 'Folders'],
            [CassetteTape, 'Tapes'],
            [List, 'List'],
          ].map(([Glyph, m]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
            >
              <Glyph size={16} />
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className={'objects ' + mode}>
        {extras.map(([n, d], i) => {
          const Glyph = icons[i];
          return (
            <button
              style={{ '--papercolor': colors[i] }}
              key={n}
              onClick={() => set(i)}
              aria-pressed={active === i}
              aria-controls="inspector"
            >
              {mode === 'Folders' ? (
                <span className="folder-art" aria-hidden="true">
                  <i />
                  <span className="sheetlet">
                    <Glyph size={20} />
                    <i />
                    <i />
                  </span>
                  <span className="cover">
                    <b>0{i + 1}</b>
                    <Glyph />
                  </span>
                </span>
              ) : mode === 'Tapes' ? (
                <span className="tape-art" aria-hidden="true">
                  <span className="sticker">
                    <strong>{n}</strong>
                    <span className="rollers">
                      <i />
                      <em />
                      <i />
                    </span>
                  </span>
                  <span className="base" />
                </span>
              ) : (
                <Glyph />
              )}
              <strong>{n}</strong>
              {mode === 'List' && <span>{d}</span>}
            </button>
          );
        })}
      </div>
      <div
        id="inspector"
        aria-live="polite"
        style={{ '--papercolor': colors[active] }}
      >
        <div className="inspector-title">
          <Icon size={19} />
          <b>{name}</b>
          <span>{tag}</span>
        </div>
        <div key={active} className="filebody">
          <p>{notes[active]}</p>
          <a
            className="pill ink"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {!url.startsWith('https://github.com/') ? (
              <>
                <Globe size={17} />
                Visit app
              </>
            ) : (
              <>
                <Github size={17} />
                Source code
              </>
            )}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
