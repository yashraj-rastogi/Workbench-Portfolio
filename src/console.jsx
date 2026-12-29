import { useRef, useState, useEffect } from 'react';
import { Terminal, Github, RefreshCw, ArrowUpRight } from 'lucide-react';
import { contact, projects, skills } from './profile';

const snapshot = [
  ['muneemji', 'bc70e432bd6b978cecc47dbdddd63136aedb50c5', '2026-12-27'],
  ['RevGuard', '7cdcfac9e9befe451d2172992e4780e9032fb2ba', '2026-12-26'],
  ['Crisis-OS', '0e6056b3a93e56227d73dd96184cf42606edc16b', '2026-04-27'],
  [
    'voice-detection-api',
    '146e31a31f30590c2aa9059782bc43b0a824352b',
    '2026-02-12',
  ],
];
function Activity() {
  const [rows, set] = useState(snapshot);
  const [status, note] = useState('Saved commits · UTC');
  const busy = status === 'Checking GitHub…';
  async function refresh() {
    note('Checking GitHub…');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const fresh = await Promise.all(
        snapshot.map(async ([repo]) => {
          const r = await fetch(
            'https://api.github.com/repos/yashraj-rastogi/' +
              repo +
              '/commits?author=yashraj-rastogi&per_page=1',
            { signal: controller.signal, credentials: 'omit' },
          );
          if (!r.ok) throw Error();
          const [item] = await r.json();
          if (!/^[a-f0-9]{40}$/.test(item.sha)) throw Error();
          return [
            repo,
            item.sha,
            new Date(item.commit.author.date).toISOString().slice(0, 10),
          ];
        }),
      );
      set(fresh.sort((a, b) => b[2].localeCompare(a[2])));
      note('Latest by Yashraj · UTC');
    } catch {
      note('Offline or limited · last known commits');
    } finally {
      clearTimeout(timer);
    }
  }
  return (
    <div className="activity">
      <div className="console-label">
        <Github size={18} /> GitHub · Featured repos
        <button aria-label="Refresh commits" disabled={busy} onClick={refresh}>
          <RefreshCw size={16} />
        </button>
      </div>
      <small role="status">{status}</small>
      {rows.map(([repo, sha, date]) => (
        <a
          key={repo}
          href={contact.github + '/' + repo + '/commit/' + sha}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{projects.find((p) => p.repo === repo)?.name ?? repo}</span>
          <time>{date}</time>
          <b>{sha.slice(0, 7)}</b>
        </a>
      ))}
    </div>
  );
}

const commands = ['about', 'projects', 'skills', 'resume', 'contact', 'clear'];
function Output({ cmd }) {
  switch (cmd) {
    case 'amber':
      return 'Amber monitor unlocked. Type green to restore the original screen.';
    case 'green':
      return 'Green monitor restored.';
    case 'chai':
      return <>☕ Chai break in Lucknow. Try amber for a warmer screen.</>;
    case 'recruiter':
      return <a href="?view=recruiter">Open recruiter view ↗</a>;
    case 'help':
      return 'Choose a command below or type one. ↑ and ↓ recall previous commands. Hint: try chai.';
    case 'about':
      return (
        <>
          I’m Yashraj, a Full-Stack &amp; Applied AI Engineer in Lucknow.{' '}
          <a href="#about">Read my story ↗</a>
        </>
      );
    case 'projects':
      return projects.map((p) => (
        <a key={p.id} href={'#work/' + p.id}>
          {p.name} ↗{' '}
        </a>
      ));
    case 'skills':
      return (
        <>
          {skills.map(([name]) => name).join(' · ')}{' '}
          <a href="#playground">Playground ↗</a>
        </>
      );
    case 'resume':
      return (
        <a href={contact.cv} download>
          Download résumé (PDF) ↓
        </a>
      );
    case 'contact':
      return <a href={'mailto:' + contact.email}>{contact.email}</a>;
    default:
      return 'Unknown command. Type help to see your options.';
  }
}

export default function Console() {
  const [amber, setAmber] = useState(false);
  const [log, write] = useState(['help']);
  const [value, type] = useState('');
  const input = useRef(null),
    history = useRef([]),
    cursor = useRef(0);
  const transcript = useRef(null);
  useEffect(() => {
    const el = transcript.current;
    el.scrollTop = el.scrollHeight;
  }, [log]);
  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'amber' || cmd === 'green') setAmber(cmd === 'amber');
    history.current = [cmd, ...history.current].slice(0, 30);
    cursor.current = 0;
    write((old) => (cmd === 'clear' ? [] : [...old.slice(-12), cmd]));
    type('');
    input.current.focus({ preventScroll: true });
  }
  function recall(e) {
    if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    cursor.current = Math.max(
      0,
      Math.min(
        history.current.length,
        cursor.current + (e.key === 'ArrowUp' ? 1 : -1),
      ),
    );
    type(history.current[cursor.current - 1] || '');
  }
  return (
    <section
      className="console-shell"
      id="terminal"
      aria-label="Workbench terminal"
    >
      <div className="phosphor" data-amber={amber || undefined}>
        <div className="terminal">
          <div className="console-label">
            <Terminal size={19} /> YR / Terminal
          </div>
          <div className="transcript" role="log" ref={transcript}>
            {log.map((cmd, i) => (
              <div key={i + cmd}>
                <b>$ {cmd}</b>
                <div>
                  <Output cmd={cmd} />
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
            }}
          >
            <label htmlFor="prompt">yr:~ $</label>
            <input
              id="prompt"
              aria-label="Terminal command"
              placeholder="Type help"
              value={value}
              maxLength={64}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => type(e.target.value)}
              onKeyDown={recall}
            />
            <button aria-label="Run command">
              <ArrowUpRight size={18} />
            </button>
          </form>
          <div className="command-row">
            {commands.map((c) => (
              <button key={c} onClick={() => run(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <Activity />
      </div>
    </section>
  );
}
