"use client";

import Link from "next/link";
import Image from "next/image";
import { type PointerEvent, type ReactNode, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import type { MediaId } from "@/data/media";
import { getStay } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";

interface Spot {
  id: string;
  name: string;
  /** Where it sits on the aerial photograph, in percent. Left out where it cannot be seen from above. */
  at?: { x: number; y: number };
  photo: MediaId;
  text: string;
  href: string;
  link: string;
}

const stay = (slug: string, at: Spot["at"], photo: MediaId, text: string): Spot => {
  const data = getStay(slug)!;
  return {
    id: slug,
    name: data.name,
    at,
    photo,
    text: `${text} ${rupees(data.rate)} a night.`,
    href: `/stays/${slug}`,
    link: "See this stay",
  };
};

const SPOTS: readonly Spot[] = [
  {
    id: "lake",
    name: "The lake",
    at: { x: 30, y: 30 },
    photo: "lake-sunset-hills",
    text: "The water at the edge of the property, with a wooded hill across it.",
    href: "/gallery",
    link: "See the lake in pictures",
  },
  stay("la-maison-rouge", { x: 34, y: 72 }, "rouge-night", "Red brick under a tiled roof."),
  stay("maison-de-verre", { x: 48, y: 84 }, "glass-house-exterior", "Our A-frame glass house."),
  stay("le-rocher-villa", undefined, "villa-exterior", "Raised among the mango and palm trees."),
  {
    id: "ropes",
    name: "Rope course",
    photo: "rope-bridge",
    text: "Ziplining, multi-vine, hanging and Burma bridges and a high beam.",
    href: "/adventure",
    link: "See the adventure",
  },
  {
    id: "pool",
    name: "The pool",
    at: { x: 64, y: 75 },
    photo: "pool-wide",
    text: "The blue-tiled pool among the palms, part of every package.",
    href: "/packages",
    link: "See packages",
  },
  {
    id: "bonfire",
    name: "Bonfire circle",
    photo: "bonfire",
    text: "Benches around the fire as the light goes.",
    href: "/packages",
    link: "See evening packages",
  },
  {
    id: "steps",
    name: "Stone steps",
    photo: "stone-steps",
    text: "Steps climbing between the palms and thick green trees.",
    href: "/gallery",
    link: "Walk the grounds",
  },
  {
    id: "mango-lawn",
    name: "Mango lawn",
    photo: "mango-lawn",
    text: "A shaded lawn under low mango branches.",
    href: "/adventure#games",
    link: "See the games",
  },
  {
    id: "garden-path",
    name: "Garden path",
    at: { x: 74, y: 72 },
    photo: "garden-path",
    text: "The red earth path through the garden, shaded by mango and palm.",
    href: "/about",
    link: "About the place",
  },
];

const ZOOMS = [1, 1.8, 2.8];

/** Keeps the photograph covering its frame. Offsets are percentages of the frame. */
const hold = (value: number, zoom: number) => Math.min(0, Math.max(100 - 100 * zoom, value));
const centred = (at: { x: number; y: number }, zoom: number) => ({
  zoom,
  x: hold(50 - at.x * zoom, zoom),
  y: hold(50 - at.y * zoom, zoom),
});

/** An aerial photograph of the grounds: pick a place, zoom in and drag around. */
export default function Grounds({ intro }: { intro?: ReactNode }) {
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const [picked, setPicked] = useState<string>();
  const [dragging, setDragging] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const spot = SPOTS.find((s) => s.id === picked);

  const choose = (next: Spot) => {
    setPicked(next.id);
    if (next.at) setView(centred(next.at, ZOOMS[1]));
  };
  const reset = () => {
    setPicked(undefined);
    setView({ zoom: 1, x: 0, y: 0 });
  };
  const step = (dir: 1 | -1) => {
    const i = ZOOMS.indexOf(view.zoom);
    const zoom = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, i + dir))];
    setView({ zoom, x: hold(view.x, zoom), y: hold(view.y, zoom) });
  };
  const down = (e: PointerEvent) => {
    if (view.zoom === 1) return;
    drag.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag.current || !frame.current) return;
    const box = frame.current.getBoundingClientRect();
    const dx = ((e.clientX - drag.current.x) / box.width) * 100;
    const dy = ((e.clientY - drag.current.y) / box.height) * 100;
    drag.current = { x: e.clientX, y: e.clientY };
    setView((v) => ({ ...v, x: hold(v.x + dx, v.zoom), y: hold(v.y + dy, v.zoom) }));
  };
  const up = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <figure className="grounds">
      <div className="atlas">
        <div
          ref={frame}
          className="atlas-frame atlas-aerial"
          data-zoomed={view.zoom > 1}
          data-dragging={dragging}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div
            className="atlas-sheet"
            style={{ transform: `translate(${view.x}%, ${view.y}%) scale(${view.zoom})` }}
          >
            <Image
              src="/media/resort-aerial.jpg"
              alt="The resort seen from above, among coconut palms beside the lake"
              fill
              sizes="(max-width: 899px) 100vw, 900px"
              quality={85}
              draggable={false}
            />
            {SPOTS.filter((s) => s.at).map((s) => (
              <button
                key={s.id}
                type="button"
                className="pin"
                aria-pressed={s.id === picked}
                style={{
                  left: `${s.at!.x}%`,
                  top: `${s.at!.y}%`,
                  transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                }}
                onClick={() => choose(s)}
              >
                <i aria-hidden="true" />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
          <div className="atlas-zoom">
            <button type="button" aria-label="Zoom in" disabled={view.zoom === ZOOMS[ZOOMS.length - 1]} onClick={() => step(1)}>
              +
            </button>
            <button type="button" aria-label="Zoom out" disabled={view.zoom === 1} onClick={() => step(-1)}>
              −
            </button>
            <button type="button" className="atlas-reset" onClick={reset}>
              Reset
            </button>
          </div>
        </div>

        <div className="atlas-card" aria-live="polite">
          {intro}
          {spot ? (
            <div key={spot.id} className="atlas-spot">
              <Photo id={spot.photo} sizes="(max-width: 899px) 100vw, 340px" />
              <h3>{spot.name}</h3>
              <p>{spot.text}</p>
              <Link href={spot.href} className="more-link" prefetch={false}>
                {spot.link}
                <Icon name="right" size={16} />
              </Link>
            </div>
          ) : (
            <div className="atlas-spot">
              <h3>Walk the grounds</h3>
              <p>Tap a place to zoom in and see it. Drag the photograph to look around.</p>
            </div>
          )}
          <ul className="atlas-list">
            {SPOTS.map((s) => (
              <li key={s.id}>
                <button type="button" aria-pressed={s.id === picked} onClick={() => choose(s)}>
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
