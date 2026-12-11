"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import Sheet from "@/components/ui/Sheet";
import { type Stay, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import StaycationCard from "./StaycationCard";

const offered = stays.filter((s) => s.staycation);
const pad = (n: number) => String(n + 1).padStart(2, "0");

function Module({ stay, index, onBook }: { stay: Stay; index: number; onBook: () => void }) {
  const list = stay.amenities.length ? stay.amenities : stay.features;
  return (
    <article className="pk-module" id={stay.slug} data-flip={index % 2 === 1} aria-label={stay.name}>
      <span className="pk-no" aria-hidden="true">
        {pad(index)}
      </span>
      <div className="pk-frame">
        <div className="pk-frame-photo">
          <Photo id={stay.images[0]} sizes="(max-width: 900px) 100vw, 420px" decorative />
        </div>
      </div>
      <div className="pk-title">
        <p className="pk-time">One night with a package</p>
        <h2>{stay.name}</h2>
        <p className="pk-chip">Staycation</p>
      </div>
      <div className="pk-details">
        <p className="pk-line">{stay.occupancy}</p>
        <p className="pk-price">
          <strong>{rupees(stay.staycation ?? stay.rate)}</strong> one night with a package ·{" "}
          <s>{rupees(stay.rate)}</s> usual rate
        </p>
        <p>Pick any activity package, do it by day, then keep the night.</p>
        <ul className="pk-bullets">
          {list.slice(0, 6).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="pk-actions" data-avoid-float>
          <button type="button" className="lp-pill lp-pill-light book-now" onClick={onBook}>
            Book now<span className="visually-hidden"> {stay.name} staycation</span>
            <span className="book-arrow" aria-hidden="true">
              &rarr;
            </span>
          </button>
          <Link href={`/stays/${stay.slug}`} className="lp-pill lp-pill-line">
            View stay<span className="visually-hidden"> {stay.name}</span>
          </Link>
        </div>
      </div>
      <div className="pk-strips" aria-hidden="true">
        {stay.images.slice(0, 3).map((id) => (
          <div key={id} className="pk-strip">
            <Photo id={id} sizes="140px" decorative />
          </div>
        ))}
      </div>
    </article>
  );
}

export default function StaycationParts() {
  const [booking, setBooking] = useState<Stay>();
  return (
    <>
      <div className="pk-modules">
        {offered.map((stay, i) => (
          <Module key={stay.slug} stay={stay} index={i} onBook={() => setBooking(stay)} />
        ))}
      </div>
      {booking && (
        <Sheet title={`${booking.name} staycation`} onClose={() => setBooking(undefined)}>
          <StaycationCard stay={booking} />
        </Sheet>
      )}
    </>
  );
}
