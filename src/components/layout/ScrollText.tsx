"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TEXT = ":is(h1, h2, h3, h4, p, li, blockquote, figcaption, .lp-pill, .xp-all)";
const TARGETS = `main ${TEXT}, .ft ${TEXT}, .ft-map`;
/* These move on their own, or must be readable the moment they appear. */
const SKIP = ".lp-hero, .page-hero, .pk-hero, .hero, .grounds, .carousel, .act-rail, .map-ask, dialog, form";
const HEADING = "h1, h2, h3";

/**
 * Text comes into focus as it scrolls into view. It uses the Web Animations API,
 * so the markup is never changed and the page reads normally without it.
 */
export default function ScrollText() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) return;
    const seen = new WeakSet<Element>();
    const waiting = new Map<Element, Animation>();

    const watcher = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        const animation = waiting.get(entry.target);
        // Anything already scrolled past is shown too.
        if (!animation || (!entry.isIntersecting && entry.boundingClientRect.top > 0)) continue;
        animation.effect?.updateTiming({ delay: Math.min(order++, 5) * 90 });
        animation.play();
        waiting.delete(entry.target);
        watcher.unobserve(entry.target);
      }
    });

    const prepare = () => {
      const chosen = new Set<Element>();
      for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
        if (seen.has(el) || el.closest(SKIP)) continue;
        // A list item or block holding a heading is a layout box: animate what is inside it.
        if (!el.matches(HEADING) && el.querySelector(HEADING)) continue;
        let parent = el.parentElement;
        while (parent && !chosen.has(parent)) parent = parent.parentElement;
        if (parent) continue;
        seen.add(el);
        // What is on screen already stays put, so nothing blinks.
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        chosen.add(el);
        const big = el.matches(HEADING);
        const animation = el.animate(
          [
            { opacity: 0, translate: `0 ${big ? 44 : 26}px`, filter: `blur(${big ? 12 : 6}px)` },
            { opacity: 1, translate: "0 0", filter: "blur(0)" },
          ],
          { duration: big ? 1100 : 850, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        );
        animation.pause();
        waiting.set(el, animation);
        watcher.observe(el);
      }
    };

    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(prepare);
    };
    // Pages and late sections arrive after the first pass.
    const changes = new MutationObserver(later);
    changes.observe(document.body, { childList: true, subtree: true });
    later();

    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      watcher.disconnect();
      waiting.forEach((animation) => animation.cancel());
    };
  }, [reduced]);

  return null;
}
