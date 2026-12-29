import { useLayoutEffect } from 'react';
import { useSetting } from './shortcuts';

export default function Lamp() {
  const [night, toggle] = useSetting('workbench.night', false);
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute('data-night', night);
    document.querySelector('meta[name="theme-color"]').content = night
      ? '#191b25'
      : '#f8f8f5';
  }, [night]);
  return (
    <button
      type="button"
      className="desk-lamp"
      onClick={toggle}
      aria-label="Night mode"
      aria-pressed={night}
      title={night ? 'Switch to day mode' : 'Switch to night mode'}
    >
      <svg
        viewBox="0 0 42 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M10 36h17M14 35l-6-14 14-13 5 5" />
        <circle cx="8" cy="21" r="2.4" fill="currentColor" />
        <g className="lamp-head">
          <circle cx="32" cy="21" r="4.6" fill="#ffce53" strokeWidth="1.5" />
          <path
            d="M20 21c0-10 8-14 14-12l-1-3 4 3-3 1c4 2 5 4 6 7Z"
            fill="currentColor"
          />
          <path
            className="rays"
            d="m27 27-2 3m7-2 1 4m4-6 3 2"
            stroke="#ffbf54"
          />
        </g>
      </svg>
    </button>
  );
}
