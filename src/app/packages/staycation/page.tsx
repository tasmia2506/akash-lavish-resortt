import Image from "next/image";
import Link from "next/link";
import GoodToKnow from "@/components/commerce/GoodToKnow";
import PackTabs from "@/components/commerce/PackTabs";
import StaycationParts from "@/components/commerce/StaycationParts";
import JsonLd from "@/components/seo/JsonLd";
import { stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Staycation packages: activities and a night's stay",
  description:
    "Book an activity package and stay the night: Maison de Verre at ₹3,000 or La Maison Rouge at ₹2,000, at Akash Lavish Resort near Mysore.",
  path: "/packages/staycation",
  og: "stays",
});

export default function StaycationPage() {
  const others = stays.filter((s) => !s.staycation);
  return (
    <>
      <div className="lp pk-page">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Packages", path: "/packages" },
            { name: "Staycation", path: "/packages/staycation" },
          ])}
        />
        <header className="pk-head">
          <div className="pk-hero">
            <div className="pk-hero-bg">
              <Image src="/media/dayout-hero.jpg" alt="" fill priority sizes="100vw" />
            </div>
            <div className="pk-hero-copy">
              <p className="pk-time">Staycation packages</p>
              <h1>Do the day. Keep the night.</h1>
              <p className="pk-lead">
                Do the activities by day, then keep the night. The stay is cheaper when you book
                both.
              </p>
              <Link href="#choose" className="lp-pill lp-pill-light">
                See the stays
              </Link>
            </div>
          </div>
        </header>

        <section id="choose" aria-label="Staycation stays">
          <PackTabs active="staycation" />
          <StaycationParts />
        </section>

        {others.map((stay) => (
          <p key={stay.slug} className="pk-fine">
            <strong>{stay.name}</strong> has no staycation rate. Book it at {rupees(stay.rate)} a
            night and add any activity package: <Link href={`/stays/${stay.slug}`}>view stay</Link>.
          </p>
        ))}
      </div>
      <GoodToKnow />
    </>
  );
}
