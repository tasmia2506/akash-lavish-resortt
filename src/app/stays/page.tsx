import Link from "next/link";
import StayParts from "@/components/commerce/StayParts";
import JsonLd from "@/components/seo/JsonLd";
import Photo from "@/components/ui/Photo";
import { stays } from "@/data/stays";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Stays among the trees in Channapatna",
  description:
    "Stay at Akash Lavish Resort: Maison de Verre, La Maison Rouge or Le Rocher Villa, from ₹2,500 a night near Mysore.",
  path: "/stays",
  og: "stays",
});

const arrow = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function StaysPage() {
  return (
    <>
      <div className="lp st-page">
        <JsonLd data={breadcrumbJsonLd([{ name: "Stays", path: "/stays" }])} />

        {/* Hero */}
        <header className="st-hero">
          <Photo id="bg-stays" sizes="100vw" quality={90} decorative />
          <div className="st-shade" aria-hidden="true" />
          <div className="st-hero-copy">
            <p className="st-eyebrow">Akash Lavish Resort · Channapatna</p>
            <h1>
              Stay <em>close to</em> Nature.
            </h1>
            <p className="st-lead">
              Choose your own check-in and check-out dates, in glass, in brick or up among the
              trees.
            </p>
            <div className="st-actions">
              <Link href="#choose" className="lp-pill lp-pill-light" prefetch={false}>
                Choose Your Stay
                <span className="lp-dot">{arrow}</span>
              </Link>
            </div>
          </div>
        </header>

        {/* The three stays at a glance */}
        <section id="choose" className="st-glance" aria-labelledby="st-glance-title">
          <h2 id="st-glance-title">
            <em>Our</em> Stays
          </h2>
          <div className="st-glance-row">
            {stays.map((s) => (
              <Link key={s.slug} href={`#${s.slug}`} className="st-glance-card" prefetch={false}>
                <span className="st-glance-photo">
                  <Photo id={s.images[0]} sizes="(max-width: 900px) 100vw, 420px" decorative />
                </span>
                <span className="st-glance-name">{s.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* The three stays, each in full */}
        <section className="st-choose-wrap" aria-label="The three stays in full">
          <StayParts />
        </section>
      </div>

    </>
  );
}
