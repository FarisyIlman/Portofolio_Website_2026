'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Dictionary } from '@/data/content';

const VIEW = { width: 400, height: 260 };
/** People walk along one long path: through camera 1, a blind gap, then camera 2. */
const PATH = 1080;
const CAMERA_2_START = 540;
const SPEED = 62; // path units per second
const START = 250;

const PEOPLE = [
  { offset: 0, shirt: '#d98f68', trousers: '#6f7f94', skin: '#8d5a3c', hair: '#1d1a2b', lane: 0 },
  { offset: PATH / 3, shirt: '#5f9d92', trousers: '#8b6448', skin: '#d9a47a', hair: '#3a2a22', lane: 10 },
  { offset: (PATH / 3) * 2, shirt: '#9585b8', trousers: '#8a8378', skin: '#b67c52', hair: '#1d1a2b', lane: -8 },
];

const reducedMotion = '(prefers-reduced-motion: reduce)';
const subscribe = (cb: () => void) => {
  const query = matchMedia(reducedMotion);
  query.addEventListener('change', cb);
  return () => query.removeEventListener('change', cb);
};

function place(person: number, camera: 0 | 1, distance: number) {
  const along = (distance + PEOPLE[person].offset) % PATH;
  // Camera 2 looks from the other side of the street and stands closer.
  return camera === 0
    ? { x: along - 50, y: 214 + PEOPLE[person].lane, scale: 1 }
    : { x: VIEW.width + 60 - (along - CAMERA_2_START), y: 236 + PEOPLE[person].lane, scale: 1.3 };
}

const transformOf = ({ x, y, scale }: ReturnType<typeof place>) => `translate(${x.toFixed(1)} ${y}) scale(${scale})`;

export function ReidDemo({ ui }: { ui: Dictionary['reid'] }) {
  const [reid, setReid] = useState(true);
  const [wanted, setWanted] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(reducedMotion).matches, () => true);
  const playing = wanted ?? !reduced;

  const root = useRef<HTMLDivElement>(null);
  const distance = useRef(START);

  useEffect(() => {
    const el = root.current;
    if (!el || !playing) return;
    const people = [...el.querySelectorAll<SVGGElement>('[data-person]')];
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      distance.current = (distance.current + dt * SPEED) % PATH;
      for (const node of people) {
        const person = Number(node.dataset.person);
        node.setAttribute('transform', transformOf(place(person, node.dataset.camera === '1' ? 1 : 0, distance.current)));
        const swing = Math.sin(distance.current / 7 + person * 2) * 24;
        node.querySelector('[data-leg="a"]')?.setAttribute('transform', `rotate(${swing} 0 -42)`);
        node.querySelector('[data-leg="b"]')?.setAttribute('transform', `rotate(${-swing} 0 -42)`);
      }
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the demo is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <figure ref={root}>
      <div role="img" aria-label={`${ui.alt} ${reid ? ui.onCaption : ui.offCaption}`} className="grid gap-3 sm:grid-cols-2">
        {([0, 1] as const).map((camera) => (
          <svg key={camera} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} className="block w-full rounded-3xl" aria-hidden>
            <Scene camera={camera} />
            {PEOPLE.map((_, i) => {
              const wrong = camera === 1 && !reid;
              return (
                <g key={i} data-person={i} data-camera={camera} transform={transformOf(place(i, camera, START))}>
                  <Pedestrian person={PEOPLE[i]} label={String(wrong ? i + 4 : i + 1)} wrong={wrong} />
                </g>
              );
            })}
            <text x="16" y="30" fontSize="15" fontWeight="700" fill="var(--ink)">{ui.camera} {camera + 1}</text>
          </svg>
        ))}
      </div>

      <figcaption className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="button"
          role="switch"
          aria-checked={reid}
          aria-label={ui.switch}
          onClick={() => setReid(!reid)}
          className="flex min-h-12 items-center gap-3 rounded-full bg-sage py-1 pl-2.5 pr-5 font-semibold"
        >
          <span className={`flex h-7 w-12 items-center rounded-full p-1 transition-colors ${reid ? 'bg-accent' : 'bg-soft'}`}>
            <span className={`size-5 rounded-full transition-transform ${reid ? 'translate-x-5 bg-panel' : 'bg-panel'}`} />
          </span>
          {reid ? ui.on : ui.off}
        </button>
        <p className="min-w-0 flex-1 basis-64">
          <span className={reid ? '' : 'font-semibold text-pen'}>{reid ? ui.onCaption : ui.offCaption}</span>{' '}
          <span className="block text-base text-soft">{ui.note}</span>
        </p>
        <button
          type="button"
          onClick={() => setWanted(!playing)}
          aria-label={playing ? ui.pause : ui.play}
          title={playing ? ui.pause : ui.play}
          className="grid size-12 place-items-center rounded-full bg-sage hover:bg-marker hover:text-on-marker"
        >
          {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
        </button>
      </figcaption>
    </figure>
  );
}

function Scene({ camera }: { camera: 0 | 1 }) {
  return (
    <>
      <rect width="400" height="260" fill="var(--scene)" />
      {camera === 0 ? (
        <g fill="var(--scene-far)">
          <rect x="0" y="52" width="92" height="104" />
          <rect x="106" y="26" width="70" height="130" />
          <rect x="190" y="70" width="120" height="86" />
          <rect x="324" y="40" width="76" height="116" />
          <rect y="156" width="400" height="6" />
          {[20, 90, 160, 230, 300, 370].map((x) => <path key={x} d={`M${x} 236h38l-8 12h-38z`} />)}
        </g>
      ) : (
        <g fill="var(--scene-far)">
          <path d="M0 0h400v18H0zM0 162h400v5H0z" />
          {[24, 124, 224, 324].map((x) => <rect key={x} x={x} y="46" width="54" height="116" rx="4" />)}
          {[-60, 40, 140, 240, 340].map((x) => <path key={x} d={`M${x + 60} 167h4l-50 93h-5z`} />)}
        </g>
      )}
    </>
  );
}

function Pedestrian({ person, label, wrong }: { person: (typeof PEOPLE)[number]; label: string; wrong: boolean }) {
  const color = wrong ? 'var(--pen)' : 'var(--accent)';
  return (
    <>
      <ellipse cx="0" cy="1" rx="17" ry="4" fill="#1a2624" opacity="0.18" />
      <g stroke={person.trousers} strokeWidth="9" strokeLinecap="round">
        <line data-leg="a" x1="0" y1="-42" x2="0" y2="-4" transform="rotate(16 0 -42)" />
        <line data-leg="b" x1="0" y1="-42" x2="0" y2="-4" transform="rotate(-16 0 -42)" />
      </g>
      <rect x="-12" y="-81" width="24" height="44" rx="10" fill={person.shirt} />
      <circle cx="0" cy="-93" r="10" fill={person.skin} />
      <path d="M-10.5-93a10.5 10.5 0 0 1 21 0q-10-7-21 0z" fill={person.hair} />
      <rect x="-26" y="-110" width="52" height="116" rx="3" fill="none" stroke={color} strokeWidth="2.5" />
      <rect x="-27.2" y="-132" width="32" height="23" rx="3" fill={wrong ? 'var(--pen)' : 'var(--marker)'} />
      <text x="-11" y="-115" textAnchor="middle" fontSize="16" fontWeight="700" fill={wrong ? 'var(--panel)' : 'var(--on-marker)'}>{label}</text>
    </>
  );
}
