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
import { withBase } from "@/lib/base";

/** Projects a visitor can book a site visit for (the two active ones). */
const VISIT_PROJECT_SLUGS = ["manor-garden", "eco-ganga"] as const;
const VISIT_PROJECTS = VISIT_PROJECT_SLUGS.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

/* 24 Dec: user - "this needs to be done better and add some image here or make this popup a lil engaging". The popup is now
 * a split panel: a real photo of the chosen project on the left (top strip on phones) that changes as the visitor picks a
 * project. 25 Dec: user - no photos inside the "Which home?" choices, the photo on the left already shows the home. */
const VISIT_PHOTOS: Record<string, string> = {
  "manor-garden": "/images/projects/manor-garden/hero.jpg",
  "eco-ganga": "/images/projects/eco-ganga/dusk.jpg",
  "": "/images/projects/the-signature/hero.jpg",
};

const SLOTS = [
  { id: "morning", label: "Morning", time: "10 am – 1 pm" },
  { id: "afternoon", label: "Afternoon", time: "1 – 4 pm" },
  { id: "evening", label: "Evening", time: "4 – 7 pm" },
] as const;

type Intro = { eyebrow: string; title: string; body: string };
type Ctx = { open: (projectSlug?: string, intro?: Intro) => void };

const DEFAULT_INTRO: Intro = {
  eyebrow: "Site visit",
  title: "Book a visit",
  body: "Walk the site, see a sample home and meet the team. Pick a day and we'll set it up.",
};

/** Set once the visitor has opened the dialog this session, so the scroll prompt never shows on top of a choice they made. */
export const VISIT_SEEN_KEY = "jivah-visit-seen";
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
  "w-full border border-ink/12 bg-white px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-ink/35 focus:border-forest focus:ring-2 focus:ring-forest/15";
const labelClass = "text-[13px] font-medium text-ink/70";

function VisitForm({
  project,
  onProject,
  onDone,
}: {
  project: string;
  onProject: (slug: string) => void;
  onDone: (name: string) => void;
}) {
  const [slot, setSlot] = useState<(typeof SLOTS)[number]["id"]>("morning");
  const id = useId();

  return (
    <form
      className="mt-6 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        onDone(String(data.get("name") ?? "").trim().split(" ")[0]);
      }}
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <label className="grid min-w-0 gap-2">
          <span className={labelClass}>Your name</span>
          <input required name="name" autoComplete="name" className={fieldClass} placeholder="Full name" />
        </label>
        <label className="grid min-w-0 gap-2">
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

      <fieldset className="grid gap-2">
        <legend className={`${labelClass} mb-2`}>Which home?</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {VISIT_PROJECTS.map((p) => (
            <label
              key={p.slug}
              className={`relative cursor-pointer border transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest/40 ${
                project === p.slug ? "border-forest bg-forest/5" : "border-ink/12 hover:border-ink/25"
              }`}
            >
              <input
                type="radio"
                name="project"
                value={p.slug}
                checked={project === p.slug}
                onChange={() => onProject(p.slug)}
                className="sr-only"
              />
              <span className="block py-3 pl-3.5 pr-2">
                <span className="block pr-7 text-[15px] font-semibold leading-tight text-ink">{p.name}</span>
                <span className="mt-1 block whitespace-nowrap text-[13px] text-muted">
                  {p.city} · {p.startingPrice.replace(" onwards", "")}
                </span>
              </span>
              {project === p.slug ? (
                <span className="absolute right-3 top-3 flex size-5 items-center justify-center bg-forest text-white">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              ) : null}
            </label>
          ))}
        </div>
        <label className="mt-1 inline-flex cursor-pointer items-center gap-2 text-[13px] text-ink/70">
          <input
            type="radio"
            name="project"
            value=""
            checked={project === ""}
            onChange={() => onProject("")}
            className="size-4 accent-[var(--forest)]"
          />
          Not sure yet - help me choose
        </label>
      </fieldset>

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
              className={`cursor-pointer border px-3 py-3 text-center transition ${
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

      <button type="submit" className="btn mt-2 min-h-[52px] w-full text-[16px] font-semibold">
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
  const [intro, setIntro] = useState<Intro>(DEFAULT_INTRO);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const open = useCallback((slug?: string, introOverride?: Intro) => {
    try {
      sessionStorage.setItem(VISIT_SEEN_KEY, "1");
    } catch {}
    setIntro(introOverride ?? DEFAULT_INTRO);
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
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input[name=name]")?.focus(), 60);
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
              className="relative max-h-[94svh] w-full overflow-y-auto bg-white shadow-[0_32px_80px_-24px_rgba(18,22,29,0.45)] sm:max-w-[560px] md:grid md:max-w-[920px] md:grid-cols-[0.85fr_1fr] md:overflow-hidden"
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: 12, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Photo side: the chosen project's building, crossfading when the choice changes */}
              <div className="relative h-[168px] overflow-hidden bg-[#F4E6DC] sm:h-[200px] md:h-auto md:min-h-full">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={project}
                    src={withBase(VISIT_PHOTOS[project] ?? VISIT_PHOTOS[""])}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,22,29,0)_40%,rgba(18,22,29,0.7)_100%)]" />
                <div className="absolute inset-x-5 bottom-4 text-white md:inset-x-8 md:bottom-8">
                  {(() => {
                    const p = VISIT_PROJECTS.find((p) => p.slug === project);
                    return p ? (
                      <>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/75">{p.city}</p>
                        <p className="mt-1 font-[family-name:var(--font-jivah-display)] text-[26px] font-light leading-tight md:text-[34px]">
                          {p.name}
                        </p>
                      </>
                    ) : (
                      <p className="font-[family-name:var(--font-jivah-display)] text-[26px] font-light leading-tight md:text-[34px]">
                        We&apos;ll help you choose.
                      </p>
                    );
                  })()}
                  <ul className="mt-3 hidden flex-wrap gap-2 md:flex">
                    {["See a sample home", "Walk the neighbourhood", "Meet the team"].map((t) => (
                      <li key={t} className=" bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative px-6 pb-7 pt-6 sm:px-9 sm:pb-9 sm:pt-8 md:max-h-[94svh] md:overflow-y-auto">
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center text-ink/60 transition hover:bg-ink/5 hover:text-ink sm:right-5 sm:top-5"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                </button>

                {sentTo === null ? (
                  <>
                    <p className="eyebrow text-forest">{intro.eyebrow}</p>
                    <h2 id={titleId} className="section-heading mt-3 pr-10 text-ink">
                      {intro.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{intro.body}</p>
                    <VisitForm project={project} onProject={setProject} onDone={(name) => setSentTo(name)} />
                  </>
                ) : (
                  <div className="py-10 text-center md:py-24">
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
                    <button type="button" onClick={close} className="btn mt-8 min-w-[160px]">
                      Done
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </BookVisitContext.Provider>
  );
}
