"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "@/components/ui/Icon";

const TABS: readonly { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "leaf" },
  { href: "/packages", label: "Packages", icon: "zipline" },
  { href: "/stays", label: "Stays", icon: "bed" },
  { href: "/adventure", label: "Experience", icon: "sunset" },
  { href: "/contact", label: "Contact", icon: "phone" },
];

/** Thumb-height navigation on phones. */
export default function AppBar() {
  const pathname = usePathname();
  return (
    <nav className="appbar" aria-label="Quick links">
      {TABS.map((tab) => {
        const here = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
        return (
          <Link key={tab.href} href={tab.href} prefetch={false} data-here={here || undefined}>
            <Icon name={tab.icon} size={20} />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
