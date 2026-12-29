import { Desk, Desktop } from './desk';
import { Shelf, Catalog } from './archive';
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import * as Tooltip from '@radix-ui/react-tooltip';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { Command } from 'cmdk';
import {
  FolderOpen,
  Mail,
  Menu,
  X,
  Keyboard,
  FileText,
  Gamepad2,
  Globe2,
  Check,
  Copy,
  List,
  LayoutGrid,
  MapPin,
  User,
  Search,
  CornerDownLeft,
  CodeXml,
  Monitor,
} from 'lucide-react';
import { projects, contact, socials, about, extras, skills } from './profile';
import Case from './case';

const Sandbox = lazy(() => import('./sandbox'));
const links = [
  ['work', 'Work', FolderOpen],
  ['about', 'About', User],
  ['playground', 'Playground', Gamepad2],
  ['contact', 'Contact', Mail],
  ['desk', 'More from my desk', FolderOpen],
  ['awards', 'Trophy shelf and credentials', FolderOpen],
];
const external = { target: '_blank', rel: 'noopener noreferrer' };
function Blink({ logo = false, monitor = false, wink = false }) {
  const box = useRef(null);
  useEffect(() => {
    if (logo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e) => {
      if (!box.current || e.pointerType === 'touch') return;
      let { left, top, width, height } = box.current.getBoundingClientRect();
      const dx = (e.clientX - left - width / 2) / innerWidth,
        dy = (e.clientY - top - height / 2) / innerHeight;
      box.current.style.setProperty(
        '--look-x',
        Math.max(-9, Math.min(9, dx * 22)) + '%',
      );
      box.current.style.setProperty(
        '--look-y',
        Math.max(-7, Math.min(7, dy * 14)) + '%',
      );
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, [logo]);
  return (
    <svg
      ref={box}
      className="face"
      viewBox="0 0 34 28"
      fill="currentColor"
      aria-hidden="true"
    >
      {monitor && (
        <>
          <path
            className="spectacles"
            fillRule="evenodd"
            d="M1 1h14v3h4V1h14v10h-2v2H21v-2h-2V7h-4v4h-2v2H3v-2H1zm3 3v6h8V4zm18 0v6h8V4z"
          />
          <path
            className="cheer"
            d="M3 10V6h3V3h3V0h3v3h3v3h2v4h-4V7h-3V5H9v2H7v3zm15 0V6h2V3h3V0h3v3h3v3h3v4h-4V7h-2V5h-2v2h-2v3z"
          />
        </>
      )}
      {wink ? (
        <path d="M7 1h5v11H7zm14 5h9v4h-9z" />
      ) : (
        <g className="eyes">
          <path d="M7 1h5v11H7zm15 0h5v11h-5z" />
        </g>
      )}
      <path d="M1 14h4v4h4v4h16v-4h4v-4h4v5h-4v4h-4v4H9v-4H5v-4H1z" />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Yashraj Rastogi home">
      <span className="brand-icon">
        <Blink logo />
      </span>
      <b>
        YR<span>.</span>
      </b>
    </a>
  );
}
function Header() {
  const [open, set] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') set(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return (
    <header className="frame header">
      <Brand />
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main" id="nav">
        {links.slice(0, 3).map(([id, label]) => (
          <a onClick={() => set(false)} href={'#' + id} key={id}>
            {label}
          </a>
        ))}
        <a
          className="mobile-contact"
          href="#contact"
          onClick={() => set(false)}
        >
          Contact
        </a>
      </nav>
      <div className="right">
        <a className="resume" href={contact.cv} {...external}>
          <FileText />
          Résumé
        </a>
        <a className="pill ink" href="#contact">
          <Mail />
          Let's talk
        </a>
        <button
          className="menu"
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <div className="shade" onClick={() => set(false)} />}
    </header>
  );
}
function Key({ item, position, reduce }) {
  const target = useRef(null);
  const distance = useTransform(position, (x) => {
    const r = target.current?.getBoundingClientRect();
    return r ? Math.abs(x - (r.x + r.width / 2)) : 500;
  });
  const scale = useSpring(
    useTransform(distance, [0, 64, 120], [1.16, 1.04, 1]),
    { stiffness: 335, damping: 22 },
  );
  const y = useSpring(useTransform(distance, [0, 64, 120], [-8, -3, 0]), {
    stiffness: 335,
    damping: 22,
  });
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <motion.a
          aria-label={item.name}
          href={item.url}
          {...(item.name === 'Email' ? {} : external)}
          ref={target}
          style={reduce ? {} : { scale, y }}
          whileTap={reduce ? {} : { scale: 0.97, y: 2 }}
          className="key"
        >
          <span>
            <item.Icon size={27} strokeWidth={2.05} />
          </span>
        </motion.a>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content sideOffset={13} className="tip">
          {item.name}
          <Tooltip.Arrow />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
function Dock() {
  const pos = useMotionValue(-999),
    reduce = useReducedMotion();
  return (
    <div
      className="dock"
      onMouseMove={(e) => pos.set(e.clientX)}
      onMouseLeave={() => pos.set(-999)}
      aria-label="Social profiles"
    >
      {socials.map((item) => (
        <Key item={item} key={item.name} position={pos} reduce={reduce} />
      ))}
    </div>
  );
}
function Clock() {
  const now = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
  const [time, set] = useState(now);
  useEffect(() => {
    const int = setInterval(() => set(now()), 10000);
    return () => clearInterval(int);
  }, []);
  return (
    <div className="clock small">
      <Globe2 />
      Lucknow, IN <span>/</span> {time} IST
    </div>
  );
}
function Hero({ onStart }) {
  const [awake, wake] = useState(false);
  const toggle = () => wake((v) => !v);
  useEffect(() => {
    const escape = (e) => {
      if (e.key === 'Escape') wake(false);
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, []);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <Header />
      <div className="frame headline">
        <h1>
          <span>Yashraj</span> <span>Rastogi</span>
        </h1>
      </div>
      <div className="stage frame">
        <motion.div
          className="hello"
          initial={{ opacity: 0.1, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="availability small">
            <i />
            Open to internships
          </p>
          <p className="bio-line">
            I’m a <strong>Full-Stack &amp; Applied AI Engineer</strong> building
            offline-first apps and AI tools in Lucknow, India.
          </p>
          <a className="pill blue" href="#work">
            <FolderOpen size={21} />
            View my work
          </a>
        </motion.div>
        <div className="machine">
          <img
            width="1254"
            height="1254"
            src="assets/machine.webp"
            alt="Cream desktop computer with a cobalt screen, a mechanical keyboard and a wired mouse"
            fetchPriority="high"
          />
          {awake ? (
            <Desktop hide={() => wake(false)} find={onStart} />
          ) : (
            <button
              className="screen"
              onClick={toggle}
              aria-label="Wake desktop"
            >
              <Blink monitor />
              <span className="scan" />
              <span className="light" />
            </button>
          )}
          <button
            className="power-key"
            title={awake ? 'Sleep' : 'Wake'}
            onClick={toggle}
            aria-label={awake ? 'Sleep desktop' : 'Wake screen'}
          ></button>
          <button
            className="on-key"
            onClick={onStart}
            aria-label="Open shortcuts"
            tabIndex={-1}
          ></button>
        </div>
        <div className="places">
          <button className="handwrite" onClick={toggle} aria-expanded={awake}>
            <svg
              className="sketch"
              viewBox="0 0 130 72"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M125 43C107 9 63 8 65 32s44-4 11-20C53 1 21 24 6 60m1-23L5 62q10-7 24-12"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{awake ? 'Sleep' : 'Click me!'}</span>
          </button>
          <Dock />
        </div>
      </div>
      <div className="frame footline">
        <Clock />
        <a className="small scroll" href="#work">
          <span className="roller" />
          Scroll to explore
        </a>
        <button
          className="shortcuts"
          aria-label="Search and shortcuts"
          onClick={onStart}
        >
          <Search size={16} /> Quick find{' '}
          <span>
            <kbd>{mac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </span>
        </button>
      </div>
    </section>
  );
}
function Diskette({ p }) {
  const [tilt, set] = useState({ rotateX: 0, rotateY: 0, y: 0 });
  const reduced = useReducedMotion();
  function move(e) {
    if (e.pointerType !== 'mouse' || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    set({
      rotateY: ((e.clientX - r.left) / r.width - 0.5) * 26,
      rotateX: (0.5 - (e.clientY - r.top) / r.height) * 24,
      y: -12,
    });
  }
  return (
    <div
      className="disk-floor"
      aria-hidden="true"
      onPointerMove={move}
      onPointerLeave={() => set({ rotateX: 0, rotateY: 0, y: 0 })}
    >
      <motion.div
        className="disk-shadow"
        animate={tilt}
        transition={{ type: 'spring', stiffness: 195, damping: 20 }}
      >
        <div className="disk" style={{ '--case': p.color, '--label': p.label }}>
          <div className="shutter-well">
            <i />
            <div className="steel">
              <span />
            </div>
          </div>
          <div className="emboss">HD</div>
          <div className="ridges" />
          <div className="disk-label">
            <div className="label-band">
              <p.icon />
              <span>YR SOFTWARE</span>
            </div>
            <div className="ruled">
              <strong>{p.name}</strong>
              <i />
            </div>
          </div>
          <div className="locks">
            <i />
            <i />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
function Work({ openProject, active, setActive }) {
  const [mode, change] = useState('disks');
  return (
    <section className="work sheet" id="work">
      <div className="frame">
        <div className="section-head">
          <h2>
            Selected work<span>.</span>
          </h2>
          <div role="group" aria-label="Choose work layout" className="seg">
            <button
              aria-pressed={mode === 'disks'}
              onClick={() => change('disks')}
            >
              <LayoutGrid />
              Disks
            </button>
            <button
              aria-pressed={mode === 'list'}
              onClick={() => change('list')}
            >
              <List />
              List
            </button>
          </div>
        </div>
        <p className="work-intro">
          Open a project to try a demo, see the engineering decisions, and
          inspect the code.
        </p>
        <div className={'projects ' + mode}>
          {projects.map((p, i) => (
            <button
              key={p.id}
              className="project"
              aria-label={'Open ' + p.name + ' case study'}
              onClick={() => openProject(p)}
              aria-haspopup="dialog"
            >
              {mode === 'disks' ? (
                <Diskette p={p} />
              ) : (
                <p.icon className="list-icon" />
              )}
              <span className="title-row">
                <strong>{p.name}</strong>
                <span>{p.type}</span>
              </span>
              {mode === 'list' && (
                <span className="project-summary">{p.summary}</span>
              )}
              <span className="open-proj">
                <FolderOpen />
                <span>Open</span>
              </span>
            </button>
          ))}
        </div>
        <Desk active={active} set={setActive} />
      </div>
    </section>
  );
}
function Bio() {
  return (
    <section className="about sheet" id="about">
      <div className="frame split">
        <div className="profile">
          <div className="polaroid">
            <div className="tape" />
            <img
              src="assets/yashraj.jpg"
              alt="Yashraj presenting at a lectern"
              width="460"
              height="460"
              loading="lazy"
            />
            <div className="signature">
              Yashraj Rastogi <span>✳</span>
            </div>
          </div>
          <div className="pin">
            <MapPin />
            Lucknow, Uttar Pradesh
          </div>
        </div>
        <div className="bio-copy">
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I study computer science at SRMCEM in Lucknow. My favorite problems
            usually start with a small question. What if the same bank
            notification arrives twice? What if a shop loses internet halfway
            through a sale?
          </p>
          <p>
            At AlgoZenith, I teach Java and data structures. Walking a class
            through binary search, step by step, is good practice for explaining
            my own code.
          </p>
          <Tabs.Root defaultValue="Experience" className="bio-tabs">
            <Tabs.List aria-label="My background">
              {Object.keys(about).map((x) => (
                <Tabs.Trigger key={x} value={x}>
                  {x}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {Object.entries(about).map(([type, rows]) => (
              <Tabs.Content key={type} value={type}>
                {rows.map(([role, org, when, details, href]) => (
                  <div className="history" key={org}>
                    <div>
                      <b>{role}</b>
                      <span>{when}</span>
                    </div>
                    <strong>{org}</strong>
                    <p>
                      {details}
                      {href && (
                        <>
                          {' '}
                          <a href={href} {...external}>
                            Credential
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </div>
      <Shelf />
    </section>
  );
}
function Footer({ onStart }) {
  const [copied, set] = useState('');
  const email = useRef();
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      set('Copied!');
    } catch {
      const selection = window.getSelection(),
        range = document.createRange();
      range.selectNodeContents(email.current);
      selection.removeAllRanges();
      selection.addRange(range);
      const ok = document.execCommand('copy');
      if (ok) selection.removeAllRanges();
      set(ok ? 'Copied!' : 'Email selected');
    }
    setTimeout(() => set(''), 2100);
  }
  return (
    <footer id="contact" className="sheet">
      <div className="frame">
        <div className="close-intro">
          <p>Open to software engineering internships and collaborations.</p>
          <a href="#top">Back to top</a>
        </div>
        <div className="goodbye">
          <h2>Let's talk.</h2>
          <button
            onClick={onStart}
            title="Open quick find"
            aria-label="Open quick find"
          >
            <Blink wink={copied === 'Copied!'} />
          </button>
        </div>
        <div className="mail-row">
          <a href={'mailto:' + contact.email} ref={email}>
            {contact.email}
          </a>
          <button aria-label="Copy email" title="Copy email" onClick={copy}>
            {copied === 'Copied!' ? <Check /> : <Copy />}
          </button>
          <span role="status">{copied}</span>
        </div>
        <div className="last">
          <span>© 2026 Yashraj Rastogi</span>
          <a href={contact.github} {...external}>
            GitHub
          </a>
          <a href={contact.linkedIn} {...external}>
            LinkedIn
          </a>
          <a href={contact.cv} {...external}>
            Résumé
          </a>
        </div>
      </div>
    </footer>
  );
}
function rankItem(value, query) {
  const text = value.toLowerCase(),
    terms = query.toLowerCase().trim().split(/\s+/);
  if (!terms.every((term) => text.includes(term))) return 0;
  return text.startsWith(terms[0]) ? 1 : 0.65;
}
function Finder({ choose, go, close }) {
  const [query, setQuery] = useState('');
  return (
    <Dialog.Content className="window finder" aria-describedby={undefined}>
      <div className="titlebar">
        <Monitor />
        <Dialog.Title>Yashraj’s desktop</Dialog.Title>
        <Dialog.Close aria-label="Close quick find">
          <X />
        </Dialog.Close>
      </div>
      <Command label="Search the portfolio" loop filter={rankItem}>
        <div className="searchbox">
          <Search />
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Find a project, skill or page…"
          />
        </div>
        <Command.List>
          <Command.Empty>
            No matches. Try “AI”, “payments” or “about”.
          </Command.Empty>
          <Command.Group heading="Project disks">
            {projects.map((p) => (
              <Command.Item
                key={p.id}
                value={
                  p.name +
                  ' ' +
                  p.type +
                  ' ' +
                  p.stack.join(' ') +
                  ' ' +
                  p.summary +
                  ' ' +
                  ({
                    revguard: 'payments billing webhooks',
                    voiceguard: 'AI ML synthetic audio',
                    muneemji: 'retail kirana offline',
                    'crisis-os': 'AI safety',
                  }[p.id] || '')
                }
                onSelect={() => choose(p)}
              >
                <p.icon />
                <b>{p.name}</b>
                <span>{p.type}</span>
              </Command.Item>
            ))}
          </Command.Group>
          {query.trim() && (
            <>
              <Command.Group heading="Toolkit">
                {skills.map(([name, Icon], i) => (
                  <Command.Item
                    key={name}
                    value={name + ' skill'}
                    onSelect={() => go('playground', i)}
                  >
                    <Icon />
                    <b>{name}</b>
                    <span>Show how I use it</span>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="More from my desk">
                {extras.map(([name, desc, tag], i) => (
                  <Command.Item
                    key={name}
                    value={name + ' ' + desc + ' ' + tag}
                    onSelect={() => go('desk', i)}
                  >
                    <Globe2 />
                    <b>{name}</b>
                    <span>{tag}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </>
          )}
          <Command.Group heading="Go to">
            {links.map(([id, name, Icon]) => (
              <Command.Item
                key={id}
                onSelect={() => go(id)}
                value={
                  name +
                  (id === 'about'
                    ? ' experience awards university'
                    : id === 'playground'
                      ? ' skills technologies physics'
                      : '')
                }
              >
                <Icon />
                {name}
              </Command.Item>
            ))}
            <Command.Item
              onSelect={() => {
                window.open(contact.cv, '_blank', 'noopener');
                close();
              }}
              value="Resume cv résumé pdf"
            >
              <FileText />
              Résumé
            </Command.Item>
          </Command.Group>
        </Command.List>
        <div className="finder-foot">
          <span>
            <Keyboard /> Use arrow keys to browse
          </span>
          <span>
            <CornerDownLeft /> Open
          </span>
        </div>
      </Command>
    </Dialog.Content>
  );
}
const sharedProject = () =>
  projects.find((p) => location.hash === '#work/' + p.id) ?? null;
function Portfolio() {
  const [pane, change] = useState(sharedProject);
  const [selection, select] = useState(null);
  const [activeDesk, setDesk] = useState(0);
  const previousFocus = useRef(null),
    to = useRef(null);
  const show = (value) => {
    if (!pane) previousFocus.current = document.activeElement;
    if (value?.id) {
      const url = '#work/' + value.id;
      if (sharedProject()) history.replaceState(history.state, '', url);
      else history.pushState({ caseStudy: true }, '', url);
    }
    change(value);
  };
  const start = () => show('finder');
  const close = () => {
    if (sharedProject()) {
      if (!to.current && history.state?.caseStudy) {
        history.back();
        return;
      }
      if (!to.current) to.current = 'work';
      history.replaceState({}, '', '#' + to.current);
    }
    change(null);
  };
  useEffect(() => {
    const update = () => change(sharedProject());
    window.addEventListener('popstate', update);
    if (!sharedProject() && links.some(([id]) => '#' + id === location.hash)) {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' });
    }
    return () => window.removeEventListener('popstate', update);
  }, []);
  useEffect(() => {
    const k = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (pane === 'finder') close();
        else start();
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [pane]);
  const restore = () => {
    if (to.current) {
      const id = to.current;
      to.current = null;
      const section = document.getElementById(id);
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
      if (location.hash !== '#' + id) history.pushState({}, '', '#' + id);
      section.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    } else previousFocus.current?.focus({ preventScroll: true });
  };
  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Provider delayDuration={80}>
        <a className="skip" href="#work">
          Skip to projects
        </a>
        <main>
          <Hero onStart={start} />
          <Work openProject={show} active={activeDesk} setActive={setDesk} />
          <Bio />
          <section className="sheet lab" id="playground">
            <div className="frame">
              <h2>
                Playground<span>.</span>
              </h2>
              <p className="work-intro">
                These are the tools I use. Toss a key around or select one to
                see where I used it.
              </p>
              <Suspense fallback={<p>Setting up the workbench…</p>}>
                <Sandbox selection={selection} />
              </Suspense>
              <Catalog />
            </div>
          </section>
        </main>
        <Footer onStart={start} />
        <Dialog.Root
          open={!!pane}
          onOpenChange={(open) => {
            if (!open) close();
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="backdrop" />
            {pane === 'finder' ? (
              <Finder
                choose={show}
                go={(id, index) => {
                  to.current = id;
                  if (index !== undefined) {
                    if (id === 'desk') setDesk(index);
                    if (id === 'playground') select({ index });
                  }
                  close();
                }}
                close={close}
              />
            ) : pane ? (
              <Case key={pane.id} p={pane} choose={show} />
            ) : null}
          </Dialog.Portal>
        </Dialog.Root>
        <FocusReturn active={!!pane} restore={restore} />
      </Tooltip.Provider>
    </MotionConfig>
  );
}
function FocusReturn({ active, restore }) {
  const last = useRef(false);
  useEffect(() => {
    if (!active && last.current) requestAnimationFrame(restore);
    last.current = active;
  }, [active]);
  return null;
}
createRoot(document.getElementById('root')).render(<Portfolio />);
