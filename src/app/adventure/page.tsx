import Link from "next/link";
import ActivityDirectory from "@/components/adventure/ActivityDirectory";
import PageHero from "@/components/layout/PageHero";
import { activityGroups } from "@/data/activities";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Adventure: ziplining, rope course, pool and water sports",
  description:
    "Ziplining, multi-vine, ladder walk, hanging and Burma bridges, high beam, pool and games, with water sports and trekking as add-ons.",
  path: "/adventure",
  og: "adventure",
});

export default function AdventurePage() {
  return (
    <>
      <div className="xp-hero">
      <PageHero
        photo="/media/activities-banner.jpg"
        title="Discover the Outdoors."
        lead="Ropes between the palms, a pool among the trees and the lake beyond."
        trail={[{ name: "Adventure", path: "/adventure" }]}
      >
        <nav className="xp-jump" aria-label="Kinds of activity">
          {activityGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.label}
            </a>
          ))}
        </nav>
      </PageHero>
      </div>
      <div className="activity-page">
        <ActivityDirectory />
      </div>
      <section className="section dm-cta xp-cta">
        <div className="wrap">
          <div className="dm-cta-card">
            <h2>Ready for a day out?</h2>
            <p>Pick a day out package, or ask us about water sports and trekking add-ons.</p>
            <div className="dm-cta-actions">
              <Link href="/packages" className="dm-pill">
                Choose a package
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
    </>
  );
}
