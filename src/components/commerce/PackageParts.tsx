"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import Sheet from "@/components/ui/Sheet";
import { included, mealsText, type Package, packages } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import PackageBooking from "./PackageBooking";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** One package as a framed module: a photo and title, the details, and a strip of its pictures. */
function Module({ pack, index, onBook }: { pack: Package; index: number; onBook: () => void }) {
  return (
    <article className="pk-module" id={pack.slug} data-flip={index % 2 === 1} aria-label={pack.name}>
      <span className="pk-no" aria-hidden="true">
        {pad(index)}
      </span>

      <div className="pk-frame">
        <div className="pk-frame-photo">
          <Photo id={pack.images[0]} sizes="(max-width: 900px) 100vw, 420px" decorative />
        </div>
      </div>

      <div className="pk-title">
        <p className="pk-time">{pack.time}</p>
        <h2>{pack.name}</h2>
        <p className="pk-chip">{pack.group === "full-day" ? "Full day" : "Evening"}</p>
      </div>

      <div className="pk-details">
        <p className="pk-line">{pack.line}</p>
        <p className="pk-price">
          <strong>{rupees(pack.adult)}</strong> per adult · {rupees(pack.child)} per child
        </p>
        <p>{mealsText(pack)}</p>
        {pack.min && <p>Minimum {pack.min} people.</p>}
        <ul className="pk-bullets">
          {[...included.adventure, ...included.games].slice(0, 6).map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="pk-actions" data-avoid-float>
          <button type="button" className="lp-pill lp-pill-light book-now" onClick={onBook}>
            Book now<span className="visually-hidden"> {pack.name}</span>
            <span className="book-arrow" aria-hidden="true">
              &rarr;
            </span>
          </button>
          <Link href={`/packages/${pack.slug}`} className="lp-pill lp-pill-line">
            View package<span className="visually-hidden"> {pack.name}</span>
          </Link>
        </div>
      </div>

      <div className="pk-strips" aria-hidden="true">
        {pack.images.map((id) => (
          <div key={id} className="pk-strip">
            <Photo id={id} sizes="140px" decorative />
          </div>
        ))}
      </div>
    </article>
  );
}

export default function PackageParts() {
  const [booking, setBooking] = useState<Package>();
  return (
    <>
      <div className="pk-modules">
        {packages.map((pack, i) => (
          <Module key={pack.slug} pack={pack} index={i} onBook={() => setBooking(pack)} />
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
            <PackageBooking pack={booking} full />
          </div>
        </Sheet>
      )}
    </>
  );
}
