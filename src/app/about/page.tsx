import Image from "next/image";
import Link from "next/link";
import Grounds from "@/components/grounds/Grounds";
import JsonLd from "@/components/seo/JsonLd";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { resort } from "@/data/resort";
import { stays } from "@/data/stays";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "About the resort and its setting",
  description:
    "A large forest property with dense greenery, a lake view and sunsets, in Channapatna near Mysore, Karnataka.",
  path: "/about",
  og: "about",
});

export default function AboutPage() {
  return (
    <div className="ab">
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />

      <header className="wrap ab-head">
        <div className="ab-head-text">
          <h1>About us</h1>
          <p className="ab-sub">A lake resort in Channapatna, near Mysore</p>
          <div className="ab-thumbs">
            <div>
              <Photo id="mango-lawn" sizes="240px" eager />
            </div>
            <div>
              <Photo id="lake-dusk-fronds" sizes="240px" eager />
            </div>
          </div>
          <p className="ab-note">
            Forest, lake
            <br />& open air
          </p>
        </div>
        <div className="ab-head-photo">
          <Image
            src="/media/resort-about-resort-path-3.webp"
            alt="The A-frame glass house and red brick cottages beside a red earth path under mango trees"
            fill
            preload
            sizes="(max-width: 800px) 200vw, 1100px"
          />
        </div>
      </header>

      <section className="section wrap ab-grid">
        <p className="ab-label">About us</p>
        <Reveal className="ab-story">
          <p className="ab-statement">{resort.summary}</p>
          <div className="ab-detail">
            <p>
              Coconut palms stand over mango trees, red earth paths run between them, and stone
              steps climb through the thicker parts. Late in the day the lake takes the colour of
              the sky: gold first, then rose, then a deep violet.
            </p>
            <div className="ab-detail-photo">
              <Image
                src="/media/resort-glass-house-exterior-3.webp"
                alt="The A-frame glass house lit from inside under a pink evening sky"
                fill
                sizes="(max-width: 800px) 100vw, 600px"
                quality={90}
              />
            </div>
          </div>
        </Reveal>
        <p className="ab-mark" aria-hidden="true">
          Akash Lavish
        </p>
      </section>

      <section className="section wrap ab-grid" id="map">
        <p className="ab-label">Around the resort</p>
        <div className="ab-block">
          <h2>Where is everything?</h2>
          <Grounds />
        </div>
      </section>

      <section className="section wrap ab-grid" id="rooms">
        <p className="ab-label">Our rooms</p>
        <div className="ab-block">
          <h2>Where you can stay</h2>
          <ul className="ab-rooms">
            {stays.map((stay) => (
              <li key={stay.slug}>
                <Link href={`/stays/${stay.slug}`}>
                  <span className="ab-room-top">
                    <strong>{stay.name}</strong>
                    <span aria-hidden="true">+</span>
                  </span>
                  <span className="ab-room-photo">
                    <Photo id={stay.images[0]} sizes="(max-width: 800px) 100vw, 380px" decorative />
                  </span>
                  <span>{stay.line}</span>
                  <small>
                    {stay.occupancy} · ₹{stay.rate.toLocaleString("en-IN")} per night
                  </small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section dm-cta">
        <div className="wrap">
          <div className="dm-cta-card">
            <h2>Come and see it</h2>
            <p>Spend a day with us, or stay the night by the lake.</p>
            <div className="dm-cta-actions">
              <Link href="/packages" className="dm-pill">
                See day out packages
              </Link>
              <a
                className="dm-pill dm-pill-line"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
