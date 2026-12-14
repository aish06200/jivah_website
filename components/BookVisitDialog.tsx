"use client";

/* Book a visit popup (11 Dec: user - "we also need a popup for book a visit", and "in this fold we need a book a visit" on the
 * project hero). One dialog for the whole site: <BookVisitProvider> sits in the root layout, and any <BookVisitButton> opens it,
 * optionally with a project already chosen. Like the other site forms it has no backend yet - submitting shows a confirmation.
 *
 *    0ms   backdrop fades in, panel rises 16px and settles
 *  Esc / backdrop click / close button  ->  closes; focus returns to the button that opened it */

import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects } from "@/lib/data";

/** Projects a visitor can book a site visit for (the two active ones). */
const VISIT_PROJECT_SLUGS = ["jivah-gardens-nagpur", "jivah-grove-nashik"] as const;
const VISIT_PROJECTS = VISIT_PROJECT_SLUGS.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

const SLOTS = [
  { id: "morning", label: "Morning", time: "10 am – 1 pm" },
  { id: "afternoon", label: "Afternoon", time: "1 – 4 pm" },
  { id: "evening", label: "Evening", time: "4 – 7 pm" },
] as const;

type Ctx = { open: (projectSlug?: string) => void };
const BookVisitContext = createContext<Ctx | null>(null);

export function useBookVisit() {
  const ctx = useContext(BookVisitContext);
  if (!ctx) throw new Error("useBookVisit must be used inside <BookVisitProvider>");
  return ctx;
}

export function BookVisitButton({
  project,
  className,
  children = "Book a visit",
  onClick,
}: {
  project?: string;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
}) {
  const { open } = useBookVisit();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        open(project);
      }}
    >
      {children}
    </button>
  );
}

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const fieldClass =
  "w-full rounded-[12px] border border-ink/12 bg-white px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-ink/35 focus:border-forest focus:ring-2 focus:ring-forest/15";
const labelClass = "text-[13px] font-medium text-ink/70";

function VisitForm({ project, onDone }: { project: string; onDone: (name: string) => void }) {
  const [slot, setSlot] = useState<(typeof SLOTS)[number]["id"]>("morning");
  const id = useId();

  return (
    <form
      className="mt-7 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        onDone(String(data.get("name") ?? "").trim().split(" ")[0]);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={labelClass}>Your name</span>
          <input required name="name" autoComplete="name" className={fieldClass} placeholder="Full name" />
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Phone</span>
          <input
            required
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\s\-]{10,15}"
            className={fieldClass}
            placeholder="+91"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className={labelClass}>Project</span>
        <select name="project" defaultValue={project} className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M4 6l4 4 4-4%22 fill=%22none%22 stroke=%22%2312161d%22 stroke-width=%221.5%22/></svg>')] bg-[length:16px] bg-[right_16px_center] bg-no-repeat pr-11`}>
          {VISIT_PROJECTS.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} · {p.city}
            </option>
          ))}
          <option value="">Not sure yet - help me choose</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className={labelClass}>Preferred date</span>
        <input required name="date" type="date" min={todayISO()} className={fieldClass} />
      </label>

      <fieldset className="grid gap-2">
        <legend className={`${labelClass} mb-2`}>Preferred time</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {SLOTS.map((s) => (
            <label
              key={s.id}
              htmlFor={`${id}-${s.id}`}
              className={`cursor-pointer rounded-[12px] border px-3 py-3 text-center transition ${
                slot === s.id ? "border-forest bg-forest/[0.06] text-ink" : "border-ink/12 text-ink/70 hover:border-ink/25"
              }`}
            >
              <input
                id={`${id}-${s.id}`}
                type="radio"
                name="slot"
                value={s.id}
                checked={slot === s.id}
                onChange={() => setSlot(s.id)}
                className="sr-only"
              />
              <span className="block text-[14px] font-semibold">{s.label}</span>
              <span className="mt-0.5 block text-[12px] text-muted">{s.time}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn-pill btn-forest mt-2 min-h-[52px] w-full text-[16px] font-semibold">
        Request visit
      </button>
      <p className="text-center text-[12px] leading-relaxed text-muted">
        We&apos;ll call you to confirm the time.
      </p>
    </form>
  );
}

export function BookVisitProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [project, setProject] = useState<string>(VISIT_PROJECT_SLUGS[0]);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const open = useCallback((slug?: string) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setProject(slug && VISIT_PROJECT_SLUGS.includes(slug as (typeof VISIT_PROJECT_SLUGS)[number]) ? slug : slug === undefined ? VISIT_PROJECT_SLUGS[0] : "");
    setSentTo(null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  // Esc to close, keep Tab inside the panel, lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input, select")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const els = panelRef.current.querySelectorAll<HTMLElement>("a, button, input, select, textarea");
      const list = Array.from(els).filter((el) => !el.hasAttribute("disabled"));
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close]);

  return (
    <BookVisitContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="book-visit"
            className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" onClick={close} aria-hidden />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="relative max-h-[92svh] w-full overflow-y-auto rounded-t-[24px] bg-white px-6 pb-7 pt-7 shadow-[0_32px_80px_-24px_rgba(18,22,29,0.45)] sm:max-w-[520px] sm:rounded-[24px] sm:px-9 sm:pb-9 sm:pt-9"
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: 12, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full text-ink/60 transition hover:bg-ink/5 hover:text-ink sm:right-5 sm:top-5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>

              {sentTo === null ? (
                <>
                  <p className="eyebrow text-forest">Site visit</p>
                  <h2 id={titleId} className="section-heading mt-3 pr-10 text-ink">
                    Book a visit
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-[16px]">
                    Walk the site, see a sample home and meet the team. Pick a day and we&apos;ll set it up.
                  </p>
                  <VisitForm project={project} onDone={(name) => setSentTo(name)} />
                </>
              ) : (
                <div className="py-6 text-center">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h2 id={titleId} className="section-heading mt-6 text-ink">
                    {sentTo ? `Thanks, ${sentTo}.` : "Thank you."}
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-muted md:text-[16px]">
                    We&apos;ve got your request. A Jivah advisor will call within one working day to confirm your visit.
                  </p>
                  <button type="button" onClick={close} className="btn-pill btn-forest mt-8 min-w-[160px]">
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </BookVisitContext.Provider>
  );
}
