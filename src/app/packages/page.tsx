import Image from "next/image";
import Link from "next/link";
import GoodToKnow from "@/components/commerce/GoodToKnow";
import PackTabs from "@/components/commerce/PackTabs";
import PackageParts from "@/components/commerce/PackageParts";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import { resort } from "@/data/resort";
import { CHILD_RULE } from "@/lib/booking/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Day-out and evening packages near Mysore",
  description:
    "Four activity packages at Akash Lavish Resort, Channapatna: ziplining and ropes, pool, games, lake views and meals, from ₹1,500 per adult.",
  path: "/packages",
  og: "packages",
});

export default function PackagesPage() {
  return (
    <>
      <div className="lp pk-page">
        <JsonLd data={breadcrumbJsonLd([{ name: "Packages", path: "/packages" }])} />

        <header className="pk-head">
          <div className="pk-hero">
            <div className="pk-hero-bg">
              <Image src="/media/dayout-hero.jpg" alt="" fill priority sizes="100vw" />
            </div>
            <div className="pk-hero-copy">
              <p className="pk-time">Day-out packages</p>
              <h1>A Day Away. A Memory That Stays.</h1>
              <p className="pk-lead">
                Take a break from your routine and spend a refreshing day surrounded by nature.
              </p>
              <Link href="#choose" className="lp-pill lp-pill-light">
                See the packages
              </Link>
            </div>
          </div>
        </header>

        <section id="choose" aria-label="Packages">
          <PackTabs active="activity" />
          <PackageParts />
        </section>

        <ul className="pk-notes">
          <li>
            <span className="pk-note-icon">
              <Icon name="child" size={26} />
            </span>
            <p>{CHILD_RULE}</p>
          </li>
          <li>
            <span className="pk-note-icon">
              <Icon name="zipline" size={26} />
            </span>
            <p>Every package includes the adventure course, pool and outdoor games.</p>
          </li>
          <li>
            <span className="pk-note-icon">
              <Icon name="tag" size={26} />
            </span>
            <p>Water sports and trekking are charged extra.</p>
          </li>
          <li>
            <span className="pk-note-icon">
              <Icon name="phone" size={26} />
            </span>
            <p>
              Need help choosing? <a href={resort.phoneHref}>Call {resort.phone}</a> or{" "}
              <Link href="/contact">ask for a call back</Link>.
            </p>
          </li>
        </ul>
      </div>
      <GoodToKnow />
    </>
  );
}
