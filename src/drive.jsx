import { driveClick } from './feedback';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FolderOpen } from 'lucide-react';
import { projects } from './profile';

function DiskArt({ p }) {
  return (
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
        <DiskArt p={p} />
      </motion.div>
    </div>
  );
}
// Pointer coordinates and the fixed flying disk use the same viewport space.
export function insideDrive(x, y, rect) {
  return (
    x >= rect.left - 10 &&
    x <= rect.right + 10 &&
    y >= rect.top - 10 &&
    y <= rect.bottom + 10
  );
}

export default function DiskShelf({ mode, openProject, blocked }) {
  const reduced = useReducedMotion();
  const drive = useRef(null),
    slot = useRef(null),
    flying = useRef(null);
  const gesture = useRef(null),
    suppress = useRef(false);
  const [held, lift] = useState(null);
  const [over, highlight] = useState(false);
  const [launch, insert] = useState(null);
  const [floating, float] = useState(false);
  const disks = mode === 'disks';

  function clear() {
    gesture.current = null;
    lift(null);
    highlight(false);
    float(false);
    insert(null);
  }
  useEffect(() => {
    if (blocked) clear();
  }, [blocked]);

  useEffect(() => {
    if (!held) return;
    const escape = (e) => {
      if (e.key === 'Escape') clear();
    };
    window.addEventListener('keydown', escape);
    window.addEventListener('resize', clear);
    window.addEventListener('popstate', clear);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', escape);
      window.removeEventListener('resize', clear);
      window.removeEventListener('popstate', clear);
      window.removeEventListener('blur', clear);
    };
  }, [held]);

  function pickDrive() {
    const r = drive.current.getBoundingClientRect();
    float(r.top < 6 || r.bottom > innerHeight - 6);
  }

  function pickup(e, p) {
    if (!disks || !e.isPrimary || e.button !== 0 || launch || blocked) return;
    suppress.current = false;
    // Touch uses native scrolling and a tap. Only the artwork is a drag handle.
    if (e.pointerType === 'touch' || !e.target.closest('.disk-floor')) return;
    gesture.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      p,
      dragging: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drag(e) {
    const g = gesture.current;
    if (!g || e.pointerId !== g.id) return;
    if (!g.dragging) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 7) return;
      g.dragging = true;
      suppress.current = true;
      pickDrive();
      lift(g.p);
    }
    g.x = e.clientX;
    g.y = e.clientY;
    if (flying.current) flying.current.style.transform = carry(g);
    highlight(insideDrive(g.x, g.y, drive.current.getBoundingClientRect()));
  }
  function carry(g) {
    return (
      'translate(' +
      g.x +
      'px,' +
      g.y +
      'px) translate(-50%,-50%) rotate(-7deg)'
    );
  }
  function lost(e) {
    if (gesture.current?.id === e.pointerId) clear();
  }
  function drop(e) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (!g.dragging) return;
    if (
      !insideDrive(e.clientX, e.clientY, drive.current.getBoundingClientRect())
    )
      return clear();
    if (reduced) {
      clear();
      driveClick();
      openProject(g.p);
      return;
    }
    insert({ x: e.clientX, y: e.clientY, size: 150, tilt: -7 });
  }
  function click(e, p) {
    if (blocked || launch || held || (e.detail > 0 && suppress.current)) return;
    if (!disks || reduced || e.detail === 0) {
      if (disks) driveClick();
      return openProject(p);
    }
    const r = e.currentTarget
      .querySelector('.disk-shadow')
      .getBoundingClientRect();
    pickDrive();
    lift(p);
    insert({
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      size: r.width,
      tilt: 0,
    });
  }
  useLayoutEffect(() => {
    if (!launch || !held || blocked) return;
    const disk = flying.current;
    const target = slot.current.getBoundingClientRect();
    const endX = target.left + target.width / 2,
      endY = target.top + target.height / 2;
    const pose = (x, y, size, angle, tilt = 0) =>
      'translate(' +
      x +
      'px,' +
      y +
      'px) translate(-50%,-50%) perspective(540px) rotate(' +
      tilt +
      'deg) rotateX(' +
      angle +
      'deg) scale(' +
      size / 150 +
      ')';
    const anim = disk.animate(
      [
        {
          transform: pose(launch.x, launch.y, launch.size, 0, launch.tilt),
          clipPath: 'inset(0%)',
          offset: 0,
          easing: 'cubic-bezier(.21,.65,.31,1)',
        },
        {
          transform: pose(
            endX,
            endY + target.width * 0.22,
            target.width * 0.88,
            60,
          ),
          clipPath: 'inset(0%)',
          offset: 0.62,
          easing: 'ease-in',
        },
        {
          transform: pose(endX, endY, target.width * 0.88, 84),
          clipPath: 'inset(98% 0 0 0)',
          offset: 1,
        },
      ],
      { duration: launch.tilt ? 370 : 590, fill: 'forwards' },
    );
    anim.onfinish = () => {
      clear();
      driveClick();
      openProject(held);
    };
    return () => {
      anim.onfinish = null;
      anim.cancel();
    };
  }, [launch, held, blocked, openProject]);

  const label = launch
    ? 'Reading ' + held.name
    : held
      ? over
        ? 'Release to load'
        : 'Drop disk here'
      : 'Drive A';
  return (
    <>
      {disks ? (
        <div className="shelf-guide">
          <p className="work-intro">
            <span className="drag-copy">
              Drag a disk into Drive A or click it
            </span>
            <span className="tap-copy">Tap a disk</span> to open a project and
            try its demo.
          </p>
          <div className="drive-space">
            <div
              ref={drive}
              className="drive"
              data-floating={floating || undefined}
              data-ready={over || undefined}
              data-reading={!!launch || undefined}
            >
              <div className="drive-slot" ref={slot} />
              <div className="drive-row">
                <i />
                <span role="status">{label}</span>
                <b />
                <em />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="work-intro">
          Open a project to try a demo, see the engineering decisions, and
          inspect the code.
        </p>
      )}
      {held && (
        <div
          aria-hidden="true"
          className="flying"
          ref={flying}
          style={{
            transform: gesture.current ? carry(gesture.current) : undefined,
          }}
        >
          <DiskArt p={held} />
        </div>
      )}
      <div className={'projects ' + mode}>
        {projects.map((p, i) => (
          <button
            key={p.id}
            className="project"
            aria-label={'Open ' + p.name + ' case study'}
            onPointerDown={(e) => pickup(e, p)}
            onPointerMove={drag}
            onPointerUp={drop}
            onLostPointerCapture={lost}
            onClick={(e) => click(e, p)}
            data-lifted={held?.id === p.id || undefined}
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
    </>
  );
}
