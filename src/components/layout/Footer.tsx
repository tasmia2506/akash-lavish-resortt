import Link from "next/link";
import ResortMap from "@/components/map/ResortMap";
import Icon, { type IconName } from "@/components/ui/Icon";
import { resort } from "@/data/resort";
import { whatsappLink } from "@/lib/whatsapp";

const pages = [
  ["/stays", "Accommodation"],
  ["/packages", "Day Out Packages"],
  ["/adventure", "Experience"],
  ["/dining", "Dining"],
  ["/about", "About Us"],
] as const;

const small = [
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms"],
  ["/cookies", "Cookies"],
  ["/sitemap.xml", "Sitemap"],
] as const;

const outside = { target: "_blank", rel: "noopener noreferrer" } as const;

const contacts: readonly [IconName, string, string, string][] = [
  ["phone", "Call us", resort.phone, resort.phoneHref],
  ["chat", "WhatsApp", "Chat with us", whatsappLink()],
  ["mail", "Email", resort.email, `mailto:${resort.email}`],
];

export default function Footer() {
  return (
    <div className="footer-shell">
      <footer className="ft">
        <div className="ft-cols">
          <div className="ft-brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- small logo */}
            <img src="/icons/logo.png" alt={resort.name} width={200} height={151} />
            <p>A forest and lake retreat in Channapatna, between Bengaluru and Mysuru.</p>
            <Link href="/contact#book" className="ft-book" prefetch={false}>
              Reserve your stay
              <span aria-hidden="true">
                <Icon name="right" size={16} />
              </span>
            </Link>
          </div>
          <nav aria-label="Pages">
            <h2>Explore</h2>
            <ul className="ft-links">
              {pages.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} prefetch={false}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Get in touch</h2>
            <ul className="ft-contacts">
              {contacts.map(([icon, label, value, href]) => (
                <li key={icon}>
                  <a href={href} {...(href.startsWith("http") ? outside : {})}>
                    <span className="ft-icon" aria-hidden="true">
                      <Icon name={icon} size={18} />
                    </span>
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Our location</h2>
            <div className="ft-map">
              <ResortMap />
              <a href={resort.googleListing} className="ft-directions" {...outside}>
                <Icon name="pin" size={18} />
                <span>{resort.location}</span>
                <b>Directions</b>
              </a>
            </div>
          </div>
        </div>
        <div className="ft-word" aria-hidden="true">
          Akash Lavish
        </div>
        <div className="ft-end">
          <p>
            © {new Date().getFullYear()} {resort.name}. All rights reserved. Designed &amp; made by{" "}
            <a href="https://www.naazailabs.com/" target="_blank" rel="noopener">
              naazailabs.com
            </a>
          </p>
          <ul>
            {small.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
