import { useLayoutEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Monitor, Move, Save, Maximize2, Minimize2, X } from 'lucide-react';

const origin = { x: 0, y: 0 };
const steps = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const movable = '(min-width: 761px) and (min-height: 460px)';

export default function DesktopWindow({
  finder = false,
  title,
  style,
  children,
}) {
  const frame = useRef(null),
    drag = useRef(null),
    position = useRef(origin);
  const [expanded, expand] = useState(false);

  function move(x, y) {
    const el = frame.current;
    const bounded = (v, space) =>
      Math.sign(v) * Math.min(Math.abs(v), Math.max(0, space / 2 - 12));
    const next = matchMedia(movable).matches
      ? {
          x: bounded(x, document.documentElement.clientWidth - el.offsetWidth),
          y: bounded(y, window.innerHeight - el.offsetHeight),
        }
      : origin;
    position.current = next;
    el.style.translate = next.x + 'px ' + next.y + 'px';
  }
  function center() {
    move(0, 0);
  }
  useLayoutEffect(() => {
    const contain = () => move(position.current.x, position.current.y);
    const observer = new ResizeObserver(contain);
    observer.observe(frame.current);
    window.addEventListener('resize', contain);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', contain);
    };
  }, []);
  function begin(e) {
    if (
      !e.isPrimary ||
      e.button !== 0 ||
      expanded ||
      e.target.closest('button') ||
      !matchMedia(movable).matches
    )
      return;
    e.preventDefault();
    const { x, y } = position.current;
    drag.current = { id: e.pointerId, dx: e.clientX - x, dy: e.clientY - y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function slide(e) {
    const g = drag.current;
    if (g?.id === e.pointerId) move(e.clientX - g.dx, e.clientY - g.dy);
  }
  function stop(e) {
    if (drag.current?.id === e.pointerId) drag.current = null;
  }
  function nudge(e) {
    if (e.key === 'Home') {
      e.preventDefault();
      center();
      return;
    }
    const delta = steps[e.key];
    if (!delta) return;
    e.preventDefault();
    const { x, y } = position.current;
    move(x + delta[0] * 24, y + delta[1] * 24);
  }
  function zoom() {
    drag.current = null;
    center();
    expand(!expanded);
  }
  return (
    <Dialog.Content
      ref={frame}
      className={'window ' + (finder ? 'finder' : 'case')}
      style={style}
      data-expanded={expanded || undefined}
      {...(finder
        ? {
            'aria-describedby': undefined,
            onOpenAutoFocus: (e) => {
              const input = frame.current.querySelector('input');
              if (input) {
                e.preventDefault();
                input.focus({ preventScroll: true });
              }
            },
          }
        : {})}
    >
      <div
        className="titlebar"
        onPointerDown={begin}
        onPointerMove={slide}
        onPointerUp={stop}
        onLostPointerCapture={stop}
        onDoubleClick={(e) => {
          if (
            !finder &&
            !e.target.closest('button') &&
            matchMedia(movable).matches
          )
            zoom();
        }}
      >
        {finder ? <Monitor /> : <Save />}
        <Dialog.Title>{title}</Dialog.Title>
        <div className="window-tools">
          <button
            disabled={expanded}
            onKeyDown={nudge}
            onClick={center}
            aria-label="Center window"
            title="Drag the title bar or use arrow keys here. Click to center."
          >
            <Move />
          </button>
          {!finder && (
            <button
              onClick={zoom}
              aria-label={expanded ? 'Restore window' : 'Expand window'}
              title={expanded ? 'Restore' : 'Expand'}
            >
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </button>
          )}
        </div>
        <Dialog.Close
          aria-label={finder ? 'Close quick find' : 'Close case study'}
        >
          <X />
        </Dialog.Close>
      </div>
      {children}
    </Dialog.Content>
  );
}
