"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "@/components/Arrows";
import { Reveal, RevealImage } from "@/components/Reveal";
import { SHOWCASE_TABS, showcaseProjects, type ShowcaseProject, type ShowcaseTab } from "@/lib/projectShowcase";

const tabClass = (on: boolean) =>
  `relative whitespace-nowrap pb-3 pt-1 text-[16px] font-semibold transition-colors md:text-[17px] ${
    on ? "text-forest" : "text-ink/60 hover:text-ink"
  }`;

function TabLine() {
  return (
    <motion.span
      layoutId="project-tab"
      className="absolute inset-x-0 -bottom-px h-0.5 bg-forest"
      transition={{ type: "spring", stiffness: 420, damping: 38 }}
    />
  );
}

function PinIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none" className="shrink-0 text-forest" aria-hidden>
      <path d="M7 15s5.5-4.6 5.5-8.6a5.5 5.5 0 1 0-11 0C1.5 10.4 7 15 7 15Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="7" cy="6.4" r="1.9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** 25 Dec: user - "can both be side by side and yet be informative". Two cards in a row, facts in a two-column grid. */
function ProjectCard({ project, order }: { project: ShowcaseProject; order: number }) {
  const href = `/projects/${project.slug}/`;
  return (
    <article className="group flex flex-col border border-line bg-white transition-shadow duration-500 hover:shadow-[0_16px_48px_-16px_rgba(18,22,29,0.10)]">
      <Link href={href} aria-label={`View ${project.name}`} className="relative block">
        <RevealImage src={project.image} alt={project.imageAlt} imageClass={project.imageClass} delay={order * 0.12} className="aspect-[4/3] bg-paper xl:aspect-[3/2]" />
        <span className={`absolute right-0 top-0 px-4 py-2 text-[14px] font-semibold ${project.soldOut ? "bg-ink text-white" : "bg-white text-forest"}`}>
          {project.tag}
        </span>
        <span className="absolute bottom-0 left-0 flex max-w-full items-center gap-2 bg-white px-4 py-2 text-[14px] font-medium text-ink">
          <PinIcon />
          {project.place}
        </span>
        {/* 25 Dec: user - View project sits on the photo, above the price; no Book a visit button on the cards */}
        <span className="btn btn-sm absolute bottom-3 right-3 md:bottom-5 md:right-5">
          View project <ArrowRight />
        </span>
      </Link>

      <Reveal delay={0.1 + order * 0.12} className="flex flex-1 flex-col p-5 sm:p-7 xl:p-9">
        <div className="flex items-start justify-between gap-5">
          <h3 className="text-[24px] leading-[1.12] text-ink md:text-[30px] xl:text-[40px]">
            <Link href={href} className="transition-colors hover:text-forest">
              {project.name}
            </Link>
          </h3>
          {project.price ? (
            <p className="shrink-0 text-right">
              <span className="block text-[13px] leading-tight text-muted">Starting at</span>
              <span className="mt-0.5 block font-serif text-[20px] leading-tight text-forest md:text-[24px] xl:text-[30px]">{project.price}</span>
            </p>
          ) : null}
        </div>

        <dl className={`mt-6 grid gap-x-5 border-t border-line xl:gap-x-8 ${project.soldOut ? "grid-cols-3" : "grid-cols-2"}`}>
          {project.facts.map((fact, i) => (
            // a line between rows, none under the last one (25 Dec: user)
            <div key={fact.label} className={`py-3 ${i < project.facts.length - (project.soldOut ? 3 : 2) ? "border-b border-line" : "pb-0"}`}>
              <dt className="text-[14px] text-muted">{fact.label}</dt>
              <dd className="mt-0.5 text-[15px] font-medium leading-[1.4] text-ink md:text-[16px] xl:text-[17px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </article>
  );
}

/** Homepage: tabs switch in place. Project pages: pass `page`, and the tabs link between the three pages. */
export function ProjectsShowcase({ page }: { page?: ShowcaseTab }) {
  const [picked, setPicked] = useState<ShowcaseTab>("active");
  const tab = page ?? picked;
  const items = showcaseProjects[tab];
  const Heading = page ? "h1" : "h2";

  return (
    <section id="projects" className="scroll-mt-16 bg-white py-[var(--section-space)]">
      <div className="site-pad">
        <div className="flex flex-col gap-6 border-b border-line md:flex-row md:items-end md:justify-between">
          <Reveal className="md:pb-5">
            <Heading className={`${page ? "page-title" : "section-heading"} text-ink`}>{page ? "Our projects" : "Featured projects"}</Heading>
          </Reveal>
          {page ? (
            <nav className="flex gap-7 md:gap-9" aria-label="Project status">
              {SHOWCASE_TABS.map((t) => (
                <Link key={t.id} href={t.href} aria-current={t.id === tab ? "page" : undefined} className={tabClass(t.id === tab)}>
                  {t.label}
                  {t.id === tab ? <TabLine /> : null}
                </Link>
              ))}
            </nav>
          ) : (
            <div className="flex gap-7 md:gap-9" role="group" aria-label="Project status">
              {SHOWCASE_TABS.map((t) => (
                <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setPicked(t.id)} className={tabClass(t.id === tab)}>
                  {t.label}
                  {t.id === tab ? <TabLine /> : null}
                </button>
              ))}
            </div>
          )}
        </div>

        {items.length ? (
          <div key={tab} className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-6 xl:gap-10">
            {items.map((project, i) => (
              <ProjectCard key={project.slug} project={project} order={i} />
            ))}
          </div>
        ) : (
          <Reveal className="mt-8 border border-line px-6 py-14 md:mt-10 md:px-12 md:py-20">
            <h3 className="text-[28px] leading-tight text-ink md:text-[36px]">No launches announced yet</h3>
            <p className="mt-3 max-w-[52ch] text-[17px] leading-[1.6] text-muted">
              New projects appear here once they are registered. Leave your details and we will tell you when the next one opens.
            </p>
            <Link href="/contact/" className="btn mt-7">
              Register interest <ArrowUpRight />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
