import { useState } from 'react';
import {
  Search,
  Keyboard,
  Globe2,
  FileText,
  CornerDownLeft,
} from 'lucide-react';
import { Command } from 'cmdk';
import DesktopWindow from './window';
import { KeyGuide } from './shortcuts';
import { projects, contact, extras, skills } from './profile';
function rankItem(value, query) {
  const text = value.toLowerCase(),
    terms = query.toLowerCase().trim().split(/\s+/);
  if (!terms.every((term) => text.includes(term))) return 0;
  return text.startsWith(terms[0]) ? 1 : 0.65;
}
export default function Finder({ links, choose, go, close, keys, toggleKeys }) {
  const [query, setQuery] = useState('');
  return (
    <DesktopWindow finder title="Yashraj’s desktop">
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
                    medeasy: 'AI Meko medicine prescription pharmacy MedSaathi',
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
      </Command>
      <KeyGuide enabled={keys} toggle={toggleKeys} />
      <div className="finder-foot">
        <span>
          <Keyboard /> Use arrow keys to browse
        </span>
        <span>
          <CornerDownLeft /> Open
        </span>
      </div>
    </DesktopWindow>
  );
}
