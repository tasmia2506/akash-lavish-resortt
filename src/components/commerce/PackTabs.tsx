import Link from "next/link";

/** Pill tab bar switching between the two kinds of package. */
export default function PackTabs({ active }: { active: "activity" | "staycation" }) {
  return (
    <nav className="pk-tabs" aria-label="Kind of package">
      <Link
        href="/packages"
        className={active === "activity" ? "is-on" : undefined}
        aria-current={active === "activity" ? "page" : undefined}
      >
        Activity packages
      </Link>
      <Link
        href="/packages/staycation"
        className={active === "staycation" ? "is-on" : undefined}
        aria-current={active === "staycation" ? "page" : undefined}
      >
        Staycation packages
      </Link>
    </nav>
  );
}
