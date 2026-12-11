import Image from "next/image";
import Link from "next/link";
import LazyGrounds from "@/components/grounds/LazyGrounds";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import type { MediaId } from "@/data/media";
import { faqPreview } from "@/data/faq";
import { packages } from "@/data/packages";
import { reviews } from "@/data/reviews";
import { stays } from "@/data/stays";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { rupees } from "@/lib/pricing";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Akash Lavish Resort | Lake view resort in Channapatna near Mysore",
  description:
    "Forest and lake view resort in Channapatna near Mysore: day-out and evening activity packages from ₹1,500, and stays from ₹2,500 a night.",
  path: "/",
  og: "home",
});

const offers: readonly {
  href: string;
  image: MediaId;
  title: string;
  text: string;
  cta: string;
}[] = [
  {
    href: "/stays",
    image: "glass-house-interior",
    title: "Accommodation",
    text: "Stay surrounded by nature.",
    cta: "Explore Stays",
  },
  {
    href: "/packages",
    image: "pool-wide",
    title: "Day Out Packages",
    text: "Make the most of your day.",
    cta: "View Packages",
  },
  {
    href: "/adventure",
    image: "rope-bridge",
    title: "Adventures",
    text: "Find your thrill outdoors.",
    cta: "Discover More",
  },
];

const moments: readonly { image: MediaId; title: string }[] = [
  { image: "pool-wide", title: "Pool" },
  { image: "ropes-palms", title: "Adventure activities" },
  { image: "mango-lawn", title: "Among the palms" },
  { image: "lake-dusk-fronds", title: "Lake views" },
];

// A real guest review supplied by the owner. Never invent or reword.
const review = reviews[0];

const arrow = <Icon name="right" size={16} />;

function Pill({
  href,
  children,
  tone,
}: {
  href: string;
  children: string;
  tone: "light" | "dark" | "line";
}) {
  return (
    <Link href={href} className={`lp-pill lp-pill-${tone}`} prefetch={false}>
      {children}
      {tone !== "line" && <span className="lp-dot">{arrow}</span>}
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="lp">
      {/* 01 Hero */}
      <section className="lp-ref lp-hero">
        <Image
          src="/media/hero-resort-path.jpg"
          alt="An A-frame glass house and red brick cottages beside a red earth path under coconut palms"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="lp-hero-img"
        />
        <div className="lp-hero-shade" aria-hidden="true" />
        <div className="lp-hero-copy">
          <p className="lp-eyebrow">Forest &amp; Lake Resort · Channapatna</p>
          <h1>
            <span className="lp-cap lp-cap-1">A Green</span>
            <em>escape</em>
            <span className="lp-cap lp-cap-3">End of the day.</span>
          </h1>
          <p className="lp-lead">
            Leave the everyday behind. Discover a place where coconut palms stand over mango trees,
            red earth paths wind through nature, and the lake welcomes you at the end of the day.
          </p>
        </div>
        <div className="lp-hero-cta">
          <Pill href="#welcome" tone="light">
            Explore the Resort
          </Pill>
          <Pill href="/packages" tone="line">
            Discover Day Out Packages
          </Pill>
        </div>
      </section>

      {/* 02 Find your escape */}
      <section className="lp-ref lp-section" id="welcome">
        <div className="lp-head">
          <h2 className="lp-h2">
            <em>Find your</em>
            <span>Escape.</span>
          </h2>
          <p>Stays, day packages and adventure. Choose the way you want to get away.</p>
        </div>
        <div className="lp-cards lp-cards-3">
          {offers.map((o) => (
            <article key={o.href} className="lp-card">
              <Link
                href={o.href}
                className="lp-card-photo"
                prefetch={false}
                tabIndex={-1}
                aria-hidden="true"
              >
                <Photo id={o.image} sizes="(max-width: 900px) 100vw, 420px" decorative />
              </Link>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <Pill href={o.href} tone="dark">
                More detailed
              </Pill>
            </article>
          ))}
        </div>
      </section>

      {/* 03 Day out */}
      <section className="lp-row lp-stack lp-tint" id="day-out">
        <div className="lp-side">
          <h2 className="lp-h2">
            <em>A Day by the</em>
            <span>Lake.</span>
          </h2>
          <p>Adventure, meals, swimming and moments worth remembering.</p>
          <Pill href="/packages" tone="dark">
            View All Packages
          </Pill>
        </div>
        <div className="lp-cards lp-cards-4">
          {packages.map((p) => (
            <Link key={p.slug} href={`/packages/${p.slug}`} className="lp-pack" prefetch={false}>
              <span className="lp-pack-photo">
                <Photo id={p.images[0]} sizes="(max-width: 900px) 100vw, 300px" decorative />
              </span>
              <span className="lp-pack-body">
                <small className="lp-pack-time">{p.time}</small>
                <b>{p.name}</b>
                <span className="lp-prices">
                  <span>
                    <strong>{rupees(p.adult)}</strong>
                    Adult
                  </span>
                  <span>
                    <strong>{rupees(p.child)}</strong>
                    Child
                  </span>
                </span>
                <small>
                  {p.meals.length ? p.meals.join(", ") : "Meals shared at booking"}
                  {p.min ? `. Minimum ${p.min} people.` : ""}
                </small>
                <span className="lp-pack-go">
                  View package
                  {arrow}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 04 About us and map */}
      <section className="lp-about" id="about">
        <div className="lp-about-bg" aria-hidden="true">
          <Image src="/media/about-leaves.jpg" alt="" fill sizes="100vw" quality={80} />
        </div>
        <h2>
          <span>Where the Forest</span>
          Finds the <em>Water.</em>
        </h2>
        <div className="lp-about-intro">
          <p>
            Akash Lavish Resort is a forest property with a beautiful lake view in Channapatna,
            between Bengaluru and Mysuru.
          </p>
          <p>
            Coconut palms stand over mango trees, red earth paths run between them, and stone steps
            climb the thicker parts. Come for a day on the ropes and in the pool, or stay and keep
            the sunset to yourself.
          </p>
        </div>
        <div className="lp-about-photo lp-about-photo-a">
          <div className="frame">
            <Image
              src="/media/resort-rouge-cottages-3.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 700px"
              quality={90}
            />
          </div>
        </div>
        <div className="lp-about-grounds" id="map">
          <LazyGrounds />
        </div>
        <div className="lp-about-cta">
          <Pill href="/about" tone="light">
            Explore About Us
          </Pill>
        </div>
      </section>

      {/* 05 Experiences */}
      <section className="lp-row lp-stack">
        <div className="lp-side">
          <h2 className="lp-h2">
            <em>More Than Just a</em>
            <span>Getaway.</span>
          </h2>
          <p>From pool dips to adventure trails, there is always something to do.</p>
          <Pill href="/adventure" tone="dark">
            Explore Experiences
          </Pill>
        </div>
        <div className="lp-cards lp-cards-4">
          {moments.map((m) => (
            <figure key={m.title} className="lp-moment">
              <Photo id={m.image} sizes="(max-width: 900px) 100vw, 260px" decorative />
              <figcaption>{m.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 06 Accommodation */}
      <section className="lp-row lp-stack lp-tint">
        <div className="lp-side">
          <h2 className="lp-h2">
            <em>Stay a Little</em>
            <span>Longer.</span>
          </h2>
          <p>Choose from our comfortable accommodation options.</p>
          <Pill href="/stays" tone="dark">
            Explore Accommodation
          </Pill>
        </div>
        <div className="lp-cards lp-cards-3">
          {stays.map((s) => (
            <Link key={s.slug} href={`/stays/${s.slug}`} className="lp-stay" prefetch={false}>
              <span className="lp-stay-photo">
                <Photo id={s.images[0]} sizes="(max-width: 900px) 100vw, 320px" decorative />
              </span>
              <span className="lp-stay-body">
                <b>{s.name}</b>
                <small>{s.occupancy}</small>
                <strong>{rupees(s.rate)} / night</strong>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 07 Reviews and questions */}
      <section className="lp-pair">
        <div className="lp-review">
          <p className="lp-label">Guest reviews</p>
          <h2>
            Stories from the <em>Stay.</em>
          </h2>
          <blockquote>
            “{review.text.length > 260 ? `${review.text.slice(0, 260).trim()}…` : review.text}”
            <cite>{review.name}, Google review</cite>
          </blockquote>
          <Pill href="/gallery#guest-stories" tone="light">
            Read More Guest Stories
          </Pill>
        </div>
        <div className="lp-faq">
          <h2>
            Everything You Need to <em>Know.</em>
          </h2>
          <Accordion items={faqPreview} />
          <Pill href="/faq" tone="dark">
            All Questions
          </Pill>
          <JsonLd data={faqJsonLd(faqPreview)} />
        </div>
      </section>

      {/* 11 Final call to action */}
      <section className="lp-final">
        <Image src="/media/cta-leaves.jpg" alt="" fill sizes="100vw" quality={80} className="lp-final-img" />
        <div className="lp-property-shade" aria-hidden="true" />
        <Reveal className="lp-property-copy lp-center">
          <h2>
            Your <em>Escape</em> Is Closer Than You Think.
          </h2>
          <p>Trade the rush for fresh air, open spaces and a little more time in nature.</p>
          <div className="lp-actions">
            <Pill href="/contact#book" tone="light">
              Plan Your Visit
            </Pill>
            <a
              className="lp-pill lp-pill-line"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat With Us
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
