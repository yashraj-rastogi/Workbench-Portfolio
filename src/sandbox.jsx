import { useRef, useState, useEffect } from 'react';
import { Dices, RotateCcw, Pause, Play, Move } from 'lucide-react';
import Matter from 'matter-js';
import { skills } from './profile';
const { Engine, Composite, Bodies, Body, Constraint, Vector } = Matter;
export default function Sandbox({ selection }) {
  const holder = useRef(),
    api = useRef({}),
    refs = useRef([]);
  const [active, setActive] = useState(0),
    [running, play] = useState(false);
  useEffect(() => {
    if (!selection) return;
    setActive(selection.index);
    api.current.reset?.();
  }, [selection]);
  useEffect(() => {
    const board = holder.current;
    const engine = Engine.create({
      enableSleeping: true,
      positionIterations: 8,
      velocityIterations: 6,
    });
    let frame = 0,
      pieces = [],
      grab = null,
      W = 0,
      H = 0,
      visible = false,
      moving = false,
      previous = 0;
    const cancel = () => {
      if (grab) Composite.remove(engine.world, grab.spring);
      grab = null;
    };
    function draw() {
      pieces.forEach((p, i) => {
        const s = refs.current[i].style;
        s.transform =
          'translate3d(' +
          p.position.x +
          'px,' +
          p.position.y +
          'px,0) translate(-50%,-50%) rotate(' +
          p.angle +
          'rad)';
      });
    }
    function prepare() {
      cancel();
      moving = false;
      play(false);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      W = board.clientWidth;
      H = board.clientHeight;
      const cols = W < 600 ? 3 : W < 900 ? 4 : 6,
        rows = Math.ceil(skills.length / cols);
      const w = Math.floor(Math.min(145, (W - 25) / cols - 9)),
        h = Math.round(Math.min(w * 0.87, (H - 32) / rows - 12, 105));
      board.style.setProperty('--kw', w + 'px');
      board.style.setProperty('--kh', h + 'px');
      const pitchX = Math.min(w + 22, (W - 16) / cols),
        pitchY = Math.min(h + 23, (H - 20) / rows);
      pieces = skills.map((_, i) => {
        const x = W / 2 + ((i % cols) - (cols - 1) / 2) * pitchX,
          y = H / 2 + (Math.floor(i / cols) - (rows - 1) / 2) * pitchY;
        return Bodies.rectangle(x, y, w, h, {
          restitution: 0.46,
          friction: 0.35,
          frictionAir: 0.018,
          chamfer: { radius: 11 },
        });
      });
      const wall = { isStatic: true, friction: 0.44, restitution: 0.39 };
      Composite.add(engine.world, [
        ...pieces,
        Bodies.rectangle(W / 2, H + 50, W + 200, 100, wall),
        Bodies.rectangle(W / 2, -50, W + 200, 100, wall),
        Bodies.rectangle(-50, H / 2, 100, H + 200, wall),
        Bodies.rectangle(W + 50, H / 2, 100, H + 200, wall),
      ]);
      draw();
    }
    const start = () => {
      if (visible && moving && !frame && !document.hidden) {
        previous = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };
    function loop(now) {
      frame = 0;
      if (!moving || !visible || document.hidden) return;
      const dt = Math.max(1, Math.min(1000 / 30, now - previous));
      previous = now;
      for (let i = 0; i < 2; i++) Engine.update(engine, dt / 2);
      pieces.forEach((p) => {
        const speed = Vector.magnitude(p.velocity);
        if (speed > 17)
          Body.setVelocity(p, Vector.mult(p.velocity, 17 / speed));
        if (
          p.position.x < 0 ||
          p.position.y < 0 ||
          p.position.x > W ||
          p.position.y > H
        ) {
          Body.setPosition(p, {
            x: Math.max(62, Math.min(W - 62, p.position.x)),
            y: Math.max(62, Math.min(H - 62, p.position.y)),
          });
          Body.setVelocity(p, { x: 0, y: 0 });
        }
      });
      draw();
      if (!grab && pieces.every((p) => p.isSleeping)) {
        moving = false;
        play(false);
        return;
      }
      frame = requestAnimationFrame(loop);
    }
    function go() {
      moving = true;
      play(true);
      start();
    }
    function shake() {
      pieces.forEach((p) => {
        Matter.Sleeping.set(p, false);
        Body.setVelocity(p, {
          x: (Math.random() - 0.5) * 24,
          y: -6 - Math.random() * 11,
        });
        Body.setAngularVelocity(p, (Math.random() - 0.5) * 0.28);
      });
      go();
    }
    const coords = (e) => {
      const r = board.getBoundingClientRect();
      return {
        x: Math.max(6, Math.min(W - 6, e.clientX - r.left)),
        y: Math.max(6, Math.min(H - 6, e.clientY - r.top)),
      };
    };
    api.current = {
      shake,
      reset: prepare,
      pause() {
        if (moving) {
          moving = false;
          play(false);
        } else {
          pieces.forEach((p) => Matter.Sleeping.set(p, false));
          go();
        }
      },
      down(e, i) {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        cancel();
        const p = pieces[i],
          a = coords(e);
        const spring = Constraint.create({
          pointA: a,
          bodyB: p,
          pointB: Vector.sub(a, p.position),
          length: 0,
          damping: 0.34,
          stiffness: 0.22,
        });
        grab = { spring, from: a, id: e.pointerId, drag: false };
        setActive(i);
      },
      move(e) {
        if (!grab || grab.id !== e.pointerId) return;
        const a = coords(e);
        if (!grab.drag && Vector.magnitude(Vector.sub(a, grab.from)) > 4) {
          grab.drag = true;
          Composite.add(engine.world, grab.spring);
          Matter.Sleeping.set(grab.spring.bodyB, false);
          go();
        }
        if (grab.drag) grab.spring.pointA = a;
      },
      cancel,
    };
    prepare();
    const ro = new ResizeObserver(() => {
      if (W !== board.clientWidth || H !== board.clientHeight) prepare();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    ro.observe(board);
    io.observe(board);
    document.addEventListener('visibilitychange', start);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', start);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, []);
  return (
    <div className="sandbox">
      <div className="tools-bar">
        <div className="tool-name">
          <Move />
          My toolkit
        </div>
        <div className="lab-actions">
          <button onClick={() => api.current.shake()}>
            <Dices />
            Shuffle
          </button>
          <button onClick={() => api.current.pause()}>
            {running ? <Pause /> : <Play />}
            {running ? 'Pause' : 'Drop'}
          </button>
          <button onClick={() => api.current.reset()}>
            <RotateCcw />
            Reset
          </button>
        </div>
      </div>
      <div className="playfield" ref={holder}>
        {skills.map(([name, Icon, color], i) => (
          <button
            key={name}
            ref={(el) => (refs.current[i] = el)}
            className="skill"
            style={{
              '--plastic': color,
              color: i === 1 || i === 8 ? '#fff' : '#171717',
            }}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            onPointerDown={(e) => api.current.down(e, i)}
            onPointerMove={(e) => api.current.move(e)}
            onLostPointerCapture={() => api.current.cancel()}
          >
            <span>
              <Icon />
              {name}
            </span>
          </button>
        ))}
      </div>
      <div className="annotation" role="status">
        <b>{skills[active][0]}</b>
        <span>{skills[active][3]}</span>
      </div>
    </div>
  );
}
