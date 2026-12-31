"use client";

/* Scroll prompt (24 Dec: user - "after 3-4 sections of scrolling give a popup to schedule a visit in our property").
 * Once the visitor has scrolled past the third section of a page (the fourth reaches the middle of the screen), the
 * Book a visit dialog opens by itself, with a softer intro. Pages with fewer sections use three screens of scrolling instead.
 * At most once per browser session, never if they already opened the dialog themselves, and never on the contact,
 * enquiry or login pages. */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useBookVisit, VISIT_SEEN_KEY } from "@/components/BookVisitDialog";

const SKIP = ["/contact", "/enquire", "/login", "/partners", "/channel-partner"];
const SECTIONS_BEFORE = 3;

export function ScrollVisitPrompt() {
  const pathname = usePathname();
  const { open } = useBookVisit();

  useEffect(() => {
    if (SKIP.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return;
    const seen = () => {
      try {
        return sessionStorage.getItem(VISIT_SEEN_KEY) === "1";
      } catch {
        return false;
      }
    };
    if (seen()) return;

    let done = false;
    const fire = () => {
      if (done || seen()) return;
      done = true;
      open(undefined, {
        eyebrow: "See it in person",
        title: "Come and visit",
        body: "Walk the neighbourhood, see a sample home and meet the team. Pick a day and we'll set it up.",
      });
    };

    const check = () => {
      if (done) return;
      const sections = document.querySelectorAll("main section");
      const target = sections[SECTIONS_BEFORE] as HTMLElement | undefined;
      const passed = target
        ? target.getBoundingClientRect().top < window.innerHeight * 0.5
        : window.scrollY > window.innerHeight * SECTIONS_BEFORE;
      if (passed) fire();
    };

    // wait a moment after the page loads, so a restored scroll position doesn't trigger it straight away
    const start = window.setTimeout(() => {
      window.addEventListener("scroll", check, { passive: true });
    }, 1500);
    return () => {
      window.clearTimeout(start);
      window.removeEventListener("scroll", check);
    };
  }, [pathname, open]);

  return null;
}
