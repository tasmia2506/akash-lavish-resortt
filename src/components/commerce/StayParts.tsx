"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Sheet from "@/components/ui/Sheet";
import { iconFor } from "@/data/icons";
import { EXTRA_BED, type Stay, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import StayBooking from "./StayBooking";

/** One stay, in full: pictures, story, what is in it, the rate, the rules and the actions. */
function Part({ stay, index, onBook }: { stay: Stay; index: number; onBook: () => void }) {
  const [shot, setShot] = useState(0);
  const picture = stay.images[shot];
  const points = stay.amenities.length ? stay.amenities : stay.features;
  return (
    <article className="st-part" id={stay.slug} data-flip={index % 2 === 1} aria-label={stay.name}>
      <div className="st-part-gallery">
        <div className="st-part-photo">
          <Photo key={picture} id={picture} sizes="(max-width: 900px) 100vw, 640px" />
        </div>
        {stay.images.length > 1 && (
          <div className="st-part-shots">
            {stay.images.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-label={`Picture ${i + 1} of ${stay.name}`}
                aria-pressed={i === shot}
                onClick={() => setShot(i)}
              >
                <Photo id={id} sizes="80px" decorative />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="st-part-info">
        <p className="st-part-no">{String(index + 1).padStart(2, "0")}</p>
        <h2>{stay.name}</h2>
        <p className="st-part-line">{stay.line}</p>
        <p>{stay.description}</p>

        <p className="st-part-price">
          <strong>{rupees(stay.rate)}</strong> a night · {stay.occupancy}
        </p>
        <p className="st-part-sub">
          {stay.staycation
            ? `${rupees(stay.staycation)} for one night with an activity package. `
            : ""}
          Extra bed {rupees(EXTRA_BED)} per person. Add-ons are charged separately.
        </p>

        <h3>{stay.amenities.length ? "Amenities" : "In the room"}</h3>
        <ul className="st-part-points">
          {points.map((name) => (
            <li key={name}>
              <Icon name={iconFor(name)} size={18} />
              {name}
            </li>
          ))}
        </ul>

        <h3>Good to know</h3>
        <ul className="st-part-know">
          {stay.goodToKnow.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <div className="st-part-actions" data-avoid-float>
          <button type="button" className="lp-pill lp-pill-light book-now" onClick={onBook}>
            Book now<span className="visually-hidden"> {stay.name}</span>
            <span className="book-arrow" aria-hidden="true">
              &rarr;
            </span>
          </button>
          <Link href={`/stays/${stay.slug}`} className="lp-pill lp-pill-line">
            View stay<span className="visually-hidden"> {stay.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function StayParts() {
  const [booking, setBooking] = useState<Stay>();
  return (
    <>
      <div className="st-parts">
        {stays.map((stay, i) => (
          <Part key={stay.slug} stay={stay} index={i} onBook={() => setBooking(stay)} />
        ))}
      </div>
      {booking && (
        <Sheet title={booking.name} onClose={() => setBooking(undefined)}>
          <div
            onClickCapture={(e) => {
              const button = (e.target as HTMLElement).closest(".actions .btn");
              // Close only once the booking panel has accepted the request.
              if (button)
                setTimeout(() => {
                  if (!button.closest(".booking-box")?.querySelector(".warn"))
                    setBooking(undefined);
                });
            }}
          >
            <StayBooking stay={booking} />
          </div>
        </Sheet>
      )}
    </>
  );
}
