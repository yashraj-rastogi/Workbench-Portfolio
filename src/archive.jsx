import { useState } from 'react';
import { FolderOpen, ArrowUpRight, Monitor, Search } from 'lucide-react';
import { records, tools } from './archive.json';
import { credential, about } from './profile';
function Cup({ i }) {
  return (
    <svg
      aria-hidden="true"
      width="76"
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
    >
      <path
        fill="#1d2031"
        fillRule="evenodd"
        d="M6 1h20v3h5v10h-3v3h-5v2h-4v5h5v3h2v4H6v-4h2v-3h5v-5H9v-2H4v-3H1V4h5zm-3 5v6h3v2h2V9H6V6zm26 0h-3v3h-2v5h2v-2h3z"
      />
      <path
        fill={['#ffb72c', '#72afff', '#bc99ff'][i]}
        d="M8 3h16v6h-2v6h-3v2h-2v9h5v2H10v-2h5v-9h-3v-2h-2V9H8z"
      />
      <path
        fill="#fffde4"
        d="M9 4h14v2H9zm2 3h2v6h-2zm5 0 1 2h3l-2 2v3l-2-2-2 2v-3l-1-2h2z"
      />
      <path fill="#0003" d="M21 6h3v3h-2v6h-3v2h-2v-3h2v-2h2z" />
    </svg>
  );
}
export function Shelf() {
  const [q, search] = useState('');
  const [selected, select] = useState(null);
  const [filter, choose] = useState('All');
  const categories = ['All', 'Badges', 'Certificates'];
  const matches = records.filter(
    ([name, issuer, url]) =>
      (filter === 'All' ||
        (filter === 'Badges') === url.includes('credly.com/badges/')) &&
      (name + ' ' + issuer).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div className="frame awards" id="awards">
      <h3>Achievement cabinet</h3>
      <div className="prizes">
        {['India AI Impact Buildathon', 'CodeRush', 'Hack Nerds'].map(
          (title, i) => (
            <div key={title}>
              <button
                className="inspect"
                aria-expanded={selected === i}
                onClick={() => select(selected === i ? null : i)}
              >
                <Cup i={i} />
                <span>
                  {selected === i ? 'Close' : 'Inspect'} {title}
                </span>
              </button>
              <strong>{i ? 'Top 10 finalist' : '5th nationally'}</strong>

              <span>
                {
                  [
                    'VoiceGuard · 40,000+ participants',
                    'National hackathon · 2026',
                    'In person · PW IOI',
                  ][i]
                }
              </span>
              {selected === i && (
                <div className="plaque">
                  {
                    about.Recognition.find(([, org]) =>
                      org.startsWith(title),
                    )?.[3]
                  }
                  {!i && (
                    <>
                      {' '}
                      <a href="https://github.com/yashraj-rastogi/voice-detection-api">
                        Explore VoiceGuard ↗
                      </a>
                    </>
                  )}
                </div>
              )}
              {!i && (
                <a href={credential} target="_blank" rel="noopener">
                  Top 2% certificate ↗
                </a>
              )}
            </div>
          ),
        )}
      </div>
      <details className="drawer">
        <summary>
          <FolderOpen />
          Credential drawer <small>20 badges · 4 certificates</small>
        </summary>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => choose(c)}
            >
              {c}
            </button>
          ))}
          <small role="status">{matches.length} results</small>
        </div>
        <label>
          <Search />
          <input
            type="search"
            placeholder="Search by name, issuer or year"
            aria-label="Search credentials"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <div className="sheets">
          {matches.map(([name, issuer, url]) => (
            <a href={url} target="_blank" rel="noopener" key={url}>
              <span>
                {name}
                <small>{issuer}</small>
              </span>
              <ArrowUpRight />
            </a>
          ))}
          {!matches.length && <p>No matches. Try Java or Google Cloud.</p>}
        </div>
      </details>
    </div>
  );
}
export function Catalog() {
  return (
    <details className="drawer">
      <summary>
        <Monitor />
        Software catalog <small>5 categories</small>
      </summary>
      {tools.map((t) => (
        <div className="toolshelf" key={t.label}>
          <strong>{t.label}</strong>
          <div>
            {t.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      ))}
    </details>
  );
}
