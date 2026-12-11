"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/stays", label: "Accommodation" },
  { href: "/packages", label: "Day Out Packages" },
  { href: "/adventure", label: "Experience" },
  { href: "/dining", label: "Dining" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
] as const;

const MORE = [
  { href: "/faq", label: "FAQ" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined;

  return (
    <>
      <header className="nav" data-scrolled={scrolled || open} data-home={pathname === "/"}>
        <Link href="/" className="nav-logo" aria-label="Akash Lavish Resort, home">
          {/* eslint-disable-next-line @next/next/no-img-element -- small vector */}
          <img src="/icons/logo.png" alt="" width={85} height={64} />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} prefetch={false} aria-current={current(link.href)}>
              {current(link.href) && (
                <m.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="nav-end">
          <Link href="/contact#book" className="btn nav-reserve" prefetch={false}>
            Reserve Your Stay
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="visually-hidden">{open ? "Close menu" : "Menu"}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      {open && (
        <nav id="nav-menu" className="nav-menu" aria-label="Main" data-lenis-prevent>
          {[...LINKS, ...MORE].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              aria-current={current(link.href)}
              onClick={() => setOpenOn(null)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
