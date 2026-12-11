import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import Backdrop from "@/components/ui/Backdrop";
import type { MediaId } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";

interface PageHeroProps {
  image?: MediaId;
  /** A picture served from /public, used in place of a catalogue image. */
  photo?: string;
  title: string;
  lead?: string;
  trail: readonly { name: string; path: string }[];
  children?: ReactNode;
}

export default function PageHero({ image, photo, title, lead, trail, children }: PageHeroProps) {
  return (
    <header className="page-hero over-photo">
      {photo ? (
        <div className="backdrop" aria-hidden="true">
          <Image
            src={photo}
            alt=""
            fill
            preload
            sizes="100vw"
            quality={70}
            style={{ objectPosition: "center 55%" }}
          />
        </div>
      ) : (
        image && <Backdrop id={image} eager />
      )}
      <div className="wrap">
        <JsonLd data={breadcrumbJsonLd(trail)} />
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            {trail.map((item, i) => (
              <li key={item.path}>
                {i === trail.length - 1 ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <Link href={item.path}>{item.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
