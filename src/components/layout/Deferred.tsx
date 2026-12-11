"use client";

import dynamic from "next/dynamic";
import { useSettled } from "@/hooks/useSettled";

const Floating = dynamic(() => import("@/components/chat/Floating"), { ssr: false });
const CookieBanner = dynamic(() => import("@/components/cookie/CookieBanner"), { ssr: false });

/** Extras that are not needed to read the page. */
export default function Deferred() {
  const ready = useSettled(7000);
  return (
    <>
      {ready && (
        <>
          <Floating />
          <CookieBanner />
        </>
      )}
    </>
  );
}
