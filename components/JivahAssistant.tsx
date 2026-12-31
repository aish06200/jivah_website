"use client";

/* Jivah assistant (25 Dec: user - "a chatbot that tells people about Jivah", like Ganesh Housing's). The site is static, so this
 * is a guided assistant: every answer below is written in advance from the facts in lib/, and typed questions are matched to
 * the closest topic. Nothing is sent anywhere and nothing is made up. */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/Arrows";
import { BookVisitButton } from "@/components/BookVisitDialog";
import { heroMetrics } from "@/lib/data";
import { showcaseProjects } from "@/lib/projectShowcase";

type Action = { label: string; href: string } | { label: string; visit: string | undefined };
type Topic = { id: string; ask: string; words: string[]; answer: string[]; actions?: Action[]; next: string[] };

const [manor, eco] = showcaseProjects.active;
const [signature, downtown] = showcaseProjects["sold-out"];
const fact = (p: typeof manor, label: string) => p.facts.find((f) => f.label === label)?.value ?? "";
const stat = (label: string) => {
  const m = heroMetrics.find((x) => x.label.toLowerCase().includes(label));
  return m ? `${m.value}${m.suffix}` : "";
};

const TOPICS: Topic[] = [
  {
    id: "projects",
    ask: "What are you building now?",
    words: ["project", "projects", "building", "available", "flat", "flats", "apartment", "home", "homes", "active", "bhk"],
    answer: [
      `Two projects are open. ${manor.name} in Dankuni has 268 two and three-bedroom homes, starting at ${manor.price}.`,
      `${eco.name} in Konnagar has 24 two and three-bedroom homes, ready to move in, starting at ${eco.price}.`,
    ],
    actions: [
      { label: manor.name, href: "/projects/manor-garden/" },
      { label: eco.name, href: "/projects/eco-ganga/" },
    ],
    next: ["price", "possession", "visit"],
  },
  {
    id: "manor",
    ask: "Tell me about Manor Garden",
    words: ["manor", "dankuni", "expressway"],
    answer: [
      `${manor.name} is off the Durgapur Expressway in Dankuni: 268 homes in four towers around a landscaped garden.`,
      `Homes are ${fact(manor, "Sizes")} (super built-up), starting at ${manor.price}. Possession is scheduled for ${fact(manor, "Possession")}. RERA number: ${fact(manor, "RERA")}.`,
    ],
    actions: [{ label: "View project", href: "/projects/manor-garden/" }, { label: "Book a visit", visit: "manor-garden" }],
    next: ["eco", "loan", "rera"],
  },
  {
    id: "eco",
    ask: "Tell me about Eco Ganga",
    words: ["eco", "ganga", "konnagar"],
    answer: [
      `${eco.name} is a single G+5 building of 24 homes near G.T. Road in Konnagar, ready to move in.`,
      `Homes are ${fact(eco, "Sizes")} (super built-up), starting at ${eco.price}.`,
    ],
    actions: [{ label: "View project", href: "/projects/eco-ganga/" }, { label: "Book a visit", visit: "eco-ganga" }],
    next: ["manor", "loan", "visit"],
  },
  {
    id: "price",
    ask: "What are the prices?",
    words: ["price", "prices", "cost", "budget", "rate", "lakh", "expensive", "cheap", "much"],
    answer: [
      `${manor.name} starts at ${manor.price} and ${eco.name} starts at ${eco.price}.`,
      "The final price depends on the home, its floor and size. Our team can give you a full cost sheet.",
    ],
    actions: [{ label: "Ask for a cost sheet", href: "/contact/" }],
    next: ["loan", "projects", "visit"],
  },
  {
    id: "possession",
    ask: "When can I move in?",
    words: ["possession", "move", "ready", "when", "handover", "delivery", "complete", "timeline"],
    answer: [`${eco.name} is ready now. ${manor.name} is under construction, with possession scheduled for ${fact(manor, "Possession")}.`],
    actions: [{ label: "Book a visit", visit: undefined }],
    next: ["projects", "rera", "price"],
  },
  {
    id: "visit",
    ask: "Can I visit a project?",
    words: ["visit", "see", "tour", "sample", "appointment", "site"],
    answer: ["Yes. Pick a project, a day and a time, and our team will call to confirm. Weekday mornings are the quietest."],
    actions: [{ label: "Book a visit", visit: undefined }],
    next: ["projects", "price", "person"],
  },
  {
    id: "rera",
    ask: "Are the projects RERA registered?",
    words: ["rera", "hira", "registered", "registration", "legal", "approved", "documents", "paperwork"],
    answer: [
      `${manor.name} is registered as ${fact(manor, "RERA")}. ${signature.name} and ${downtown.name} were registered under W.B. HIRA.`,
      "The registration page lists the numbers. For any other project, ask our team for its papers before you book.",
    ],
    actions: [{ label: "See registrations", href: "/rera/" }],
    next: ["possession", "loan", "person"],
  },
  {
    id: "loan",
    ask: "Do you help with home loans?",
    words: ["loan", "loans", "emi", "bank", "finance", "mortgage"],
    answer: ["We work with a short list of banks and housing finance companies, and you are free to use your own lender. The homebuyer guide covers eligibility, EMI and documents."],
    actions: [{ label: "Homebuyer guide", href: "/guide/" }],
    next: ["price", "projects", "visit"],
  },
  {
    id: "about",
    ask: "Who is Jivah Realty?",
    words: ["about", "jivah", "company", "who", "experience", "years", "history", "trust"],
    answer: [
      "Jivah Realty develops residential and mixed-use neighbourhoods along India’s east coast.",
      `The company counts ${stat("years")} years of experience, ${stat("million")} million sq ft delivered and ${stat("families")} families.`,
    ],
    actions: [{ label: "About us", href: "/about/" }],
    next: ["where", "sold", "projects"],
  },
  {
    id: "where",
    ask: "Where do you build?",
    words: ["where", "location", "locations", "city", "town", "kolkata", "bengal", "odisha", "andhra", "area"],
    answer: ["In West Bengal, our projects are in Behala, Dankuni, Konnagar and Tamluk. We are also growing along the coast in Odisha and Andhra Pradesh."],
    actions: [{ label: "Our presence", href: "/#locations" }],
    next: ["projects", "sold", "about"],
  },
  {
    id: "sold",
    ask: "Which projects are complete?",
    words: ["sold", "completed", "finished", "past", "previous", "delivered", "signature", "behala", "downtown", "tamluk"],
    answer: [
      `${signature.name} in Behala (58 homes, completed ${fact(signature, "Completed")}) and ${downtown.name} in Tamluk (120 homes above shops, completed ${fact(downtown, "Completed")}). Both are sold out.`,
    ],
    actions: [{ label: "See sold-out projects", href: "/projects/delivered/" }],
    next: ["projects", "about", "visit"],
  },
  {
    id: "person",
    ask: "Talk to a person",
    words: ["person", "human", "call", "phone", "email", "contact", "agent", "talk", "speak", "whatsapp", "number"],
    answer: ["Our contact page has the phone number, email and office address, and a form if you would like us to reach you."],
    actions: [{ label: "Contact us", href: "/contact/" }],
    next: ["projects", "visit", "price"],
  },
];

const byId = (id: string) => TOPICS.find((t) => t.id === id)!;
const START = ["projects", "price", "where", "visit", "about", "person"];

/** Named projects and places weigh more than general words, so "price of Manor Garden" opens Manor Garden. */
const STRONG = new Set(["manor", "dankuni", "eco", "ganga", "konnagar", "rera", "hira", "loan", "loans", "emi", "sold", "signature", "downtown", "tamluk", "behala", "visit"]);

function matchTopic(text: string): Topic | null {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  let best: Topic | null = null;
  let top = 0;
  for (const topic of TOPICS) {
    const score = words.reduce((n, w) => n + (topic.words.includes(w) ? (STRONG.has(w) ? 3 : 1) : 0), 0);
    if (score > top) [best, top] = [topic, score];
  }
  return best;
}

type Message = { from: "jivah" | "you"; text: string[]; actions?: Action[]; next?: string[] };

const HELLO: Message = { from: "jivah", text: ["Hi, I’m the Jivah assistant. What would you like to know?"], next: START };

export function JivahAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([HELLO]);
  const [draft, setDraft] = useState("");
  const [shown, setShown] = useState(false); // stays off the first screen, where it would cover the stats
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 160);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const log = logRef.current;
    const last = log?.lastElementChild as HTMLElement | null;
    if (log && last) log.scrollTop = messages.length > 1 ? Math.max(0, last.offsetTop - 76) : 0;
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      launcherRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const reply = (question: string, topic: Topic | null) =>
    setMessages((all) => [
      ...all,
      { from: "you", text: [question] },
      topic
        ? { from: "jivah", text: topic.answer, actions: topic.actions, next: topic.next }
        : {
            from: "jivah",
            text: ["I don’t have an answer for that one. Our team can help, or try one of these."],
            actions: [{ label: "Contact us", href: "/contact/" }],
            next: ["projects", "price", "visit"],
          },
    ]);

  if (!shown && !open) return null;

  return (
    <div className="fixed bottom-[calc(var(--enquire-bar)+16px)] right-4 z-[48] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open ? (
        <div
          role="dialog"
          aria-label="Jivah assistant"
          className="flex h-[min(600px,calc(100dvh-160px-var(--enquire-bar)))] w-[min(390px,calc(100vw-32px))] flex-col border border-line bg-white shadow-[0_20px_64px_-12px_rgba(18,22,29,0.18)]"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="font-serif text-[22px] leading-none text-ink">Ask Jivah</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="-mr-2 flex size-10 items-center justify-center text-ink/60 hover:text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div ref={logRef} className="relative flex-1 space-y-5 overflow-y-auto px-5 py-5" aria-live="polite">
            {messages.map((m, i) =>
              m.from === "you" ? (
                <p key={i} className="ml-auto w-fit max-w-[85%] bg-forest/10 px-4 py-2.5 text-[15px] leading-[1.5] text-ink">
                  {m.text[0]}
                </p>
              ) : (
                <div key={i}>
                  <div className="space-y-2 text-[16px] leading-[1.55] text-ink [overflow-wrap:anywhere]">
                    {m.text.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                  {m.actions ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {m.actions.map((a) =>
                        "href" in a ? (
                          <Link key={a.label} href={a.href} onClick={() => setOpen(false)} className="btn btn-sm">
                            {a.label} <ArrowRight />
                          </Link>
                        ) : (
                          <BookVisitButton key={a.label} project={a.visit} onClick={() => setOpen(false)} className="btn btn-sm">
                            {a.label} <ArrowUpRight />
                          </BookVisitButton>
                        ),
                      )}
                    </div>
                  ) : null}
                  {m.next && i === messages.length - 1 ? (
                    <ul className="mt-4 border-t border-line">
                      {m.next.map(byId).map((t) => (
                        <li key={t.id} className="border-b border-line">
                          <button type="button" onClick={() => reply(t.ask, t)} className="flex w-full items-center justify-between gap-4 py-3 text-left text-[15px] font-medium text-ink/80 transition-colors hover:text-forest">
                            {t.ask} <ArrowRight className="size-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ),
            )}
          </div>

          <form
            className="flex border-t border-line"
            onSubmit={(e) => {
              e.preventDefault();
              const q = draft.trim();
              if (!q) return;
              setDraft("");
              reply(q, matchTopic(q));
            }}
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Type your question"
              placeholder="Type your question"
              className="min-w-0 flex-1 px-5 py-4 text-[16px] text-ink outline-none placeholder:text-muted"
            />
            <button type="submit" aria-label="Send" className="flex w-14 items-center justify-center border-l border-line text-forest transition-colors hover:bg-forest hover:text-white">
              <ArrowRight className="size-5" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        aria-label="Ask Jivah"
        className="btn max-md:size-14 max-md:!p-0 shadow-[0_10px_32px_-8px_rgba(18,22,29,0.16)]"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 5h16v11H11l-4.5 3.5V16H4V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="max-md:hidden">Ask Jivah</span>
      </button>
    </div>
  );
}
