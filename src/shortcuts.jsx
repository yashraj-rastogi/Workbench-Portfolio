import { useState, useEffect } from 'react';
import { contact } from './profile';
const keys = [
  ['p', 'Projects', '#work'],
  ['a', 'About', '#about'],
  ['r', 'Résumé', contact.cv],
  ['c', 'Contact', '#contact'],
];
export function useSetting(key, fallback) {
  const [enabled, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  });
  return [
    enabled,
    () => {
      set(!enabled);
      try {
        localStorage.setItem(key, JSON.stringify(!enabled));
      } catch {
        /* Private browsing can disable storage. */
      }
    },
  ];
}
export function KeyboardLinks({ enabled, blocked }) {
  const [pressed, press] = useState('');
  useEffect(() => {
    if (blocked || !enabled) return;
    let timer;
    const handle = (e) => {
      if (
        e.isComposing ||
        e.repeat ||
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.target.isContentEditable ||
        e.target.closest('input,textarea,select,[role="textbox"]') ||
        document.querySelector('.flying, .nav.open')
      )
        return;
      const shortcut = keys.find(([key]) => key === e.key.toLowerCase());
      if (!shortcut) return;
      e.preventDefault();
      const [key, , href] = shortcut;
      press(key);
      clearTimeout(timer);
      timer = setTimeout(() => press(''), 280);
      if (href.startsWith('#')) {
        const target = document.getElementById(href.slice(1));
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (location.hash !== href) history.pushState({}, '', href);
        target.scrollIntoView();
      } else window.open(href, '_blank', 'noopener');
    };
    window.addEventListener('keydown', handle);
    return () => {
      window.removeEventListener('keydown', handle);
      clearTimeout(timer);
      press('');
    };
  }, [enabled, blocked]);
  return (
    <div
      className="hardware"
      role="group"
      aria-label="Keyboard shortcuts"
      data-pressed={pressed || undefined}
    >
      {keys.map(([key, label, href]) => (
        <a
          key={key}
          href={href}
          aria-label={label}
          aria-keyshortcuts={enabled ? key : undefined}
          data-label={label}
          data-down={pressed === key || undefined}
          {...(key === 'r'
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
        >
          {key.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export function KeyGuide({ enabled, toggle }) {
  return (
    <div className="key-guide">
      <label title="Enable single-key navigation">
        <input type="checkbox" checked={enabled} onChange={toggle} />
        Shortcuts
      </label>
      {keys.map(([key, label]) => (
        <span key={key}>
          <kbd>{key.toUpperCase()}</kbd>
          {label}
        </span>
      ))}
    </div>
  );
}
