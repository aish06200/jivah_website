import Image from "next/image";
import Link from "next/link";
import { BookVisitButton } from "@/components/BookVisitDialog";
import { projects } from "@/lib/data";
import type { ProjectStatus } from "@/lib/types";

const statusLinks: { href: string; label: string; status: ProjectStatus; note: string }[] = [
  { href: "/projects/active/", label: "Active", status: "ongoing", note: "Now selling" },
  { href: "/projects/delivered/", label: "Delivered", status: "completed", note: "Homes people live in" },
  { href: "/projects/upcoming/", label: "Upcoming", status: "upcoming", note: "Launching soon" },
];

/** Projects listed in the desktop and mobile menus (11 Dec: user - "remove downtown enclave and the signature keep only
 *  active projects and add more details about the project"). */
const SIGNATURE_HOME_SLUGS = [
  "jivah-gardens-nagpur", // Manor Garden
  "jivah-grove-nashik", // Eco Ganga
];

const signatureHomes = SIGNATURE_HOME_SLUGS.map((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Missing signature home: ${slug}`);
  return project;
});

/** Sales tag shown beside each project name (9 Dec: user - "sold out tags on all except Manor Garden and Eco Ganga - for
 *  those put the ongoing tags"; 10 Dec: "make ongoing to active"). */
const ONGOING_SLUGS = new Set(["jivah-gardens-nagpur", "jivah-grove-nashik"]);

function ProjectTag({ slug }: { slug: string }) {
  const ongoing = ONGOING_SLUGS.has(slug);
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-1 text-[10px] font-semibold leading-none tracking-[0.1em] uppercase ${
        ongoing ? "bg-forest/12 text-forest" : "bg-ink/[0.06] text-ink/55"
      }`}
    >
      {ongoing ? "Active" : "Sold out"}
    </span>
  );
}

/** Key facts shown under each project in the menus. */
function projectHomes(project: (typeof projects)[number]) {
  return project.units && project.units !== "—" ? `${project.typology} · ${project.units}` : project.typology;
}

function projectFacts(project: (typeof projects)[number]) {
  const price = project.startingPrice.replace(/\s*onwards$/i, "");
  const done = project.status === "completed";
  return [
    { label: "Starting at", value: price },
    { label: done ? "Status" : "Possession", value: done ? "Ready now" : project.possession },
  ];
}

/** One-line summary of the facts, for the phone menu. */
function projectFactsLine(project: (typeof projects)[number]) {
  return [{ label: "Homes", value: projectHomes(project) }, ...projectFacts(project)]
    .map((f) => (f.label === "Starting at" ? `from ${f.value}` : f.label === "Possession" ? `possession ${f.value}` : f.value))
    .join(" · ");
}

/** Secondary line under a project name: partnership credit (if any) and address. */
function projectSubline(project: (typeof projects)[number]) {
  return project.credit ? `${project.credit} · ${project.location}` : project.location;
}

export { signatureHomes, statusLinks, projectSubline, projectFactsLine, ProjectTag };

type Props = {
  onNavigate?: () => void;
};

/** 14 Dec: user - "design this better". Photo cards for the two active projects, a compact fact strip, and a quieter
 *  "browse all" column with a Book a visit button. */
export function ProjectsMegaMenu({ onNavigate }: Props) {
  return (
    <div className="px-8 py-8 lg:px-10">
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[minmax(0,1fr)_250px] lg:gap-12">
        <div className="flex flex-col">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-ink/45 uppercase">Active projects</p>
          <ul className="mt-5 grid flex-1 gap-5 sm:grid-cols-2">
            {signatureHomes.map((project) => {
              const facts = [{ label: "Homes", value: project.typology }, ...projectFacts(project)];
              return (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}/`}
                    onClick={onNavigate}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-ink/[0.08] transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(18,22,29,0.28)]"
                  >
                    <span className="relative block aspect-[16/8] flex-1 overflow-hidden bg-ink/5">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 420px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-forest uppercase shadow-sm">
                        <span className="size-1.5 rounded-full bg-forest" />
                        Active
                      </span>
                      <span className="absolute inset-x-4 bottom-3 block">
                        <span className="block text-[21px] font-medium leading-tight tracking-[-0.02em] text-white">
                          {project.name}
                        </span>
                        <span className="mt-0.5 block truncate text-[13px] text-white/80">{project.location}</span>
                      </span>
                    </span>

                    <dl className="grid grid-cols-3 divide-x divide-ink/[0.08] px-1 py-4">
                      {facts.map((fact) => (
                        <div key={fact.label} className="min-w-0 px-3">
                          <dt className="text-[10px] font-semibold leading-none tracking-[0.12em] text-ink/45 uppercase">
                            {fact.label === "Starting at" ? "From" : fact.label}
                          </dt>
                          <dd className="mt-2 truncate text-[14px] font-medium leading-snug text-ink">{fact.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <span className="flex items-center justify-between border-t border-ink/[0.08] px-4 py-3 text-[14px] font-semibold text-forest">
                      View project
                      <span className="grid size-7 place-items-center rounded-full bg-forest/10 transition-colors group-hover:bg-forest group-hover:text-white">
                        <svg className="size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-ink/45 uppercase">All projects</p>
          <ul className="mb-4 mt-4 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
            {statusLinks.map((item) => (
              <li key={item.status}>
                <Link href={item.href} onClick={onNavigate} className="group flex items-center justify-between gap-4 py-2.5">
                  <span>
                    <span className="block text-[16px] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-forest">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-ink/50">{item.note}</span>
                  </span>
                  <svg className="size-4 shrink-0 text-ink/35 transition-all group-hover:translate-x-0.5 group-hover:text-forest" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto rounded-2xl bg-[#f7f3ec] p-4">
            <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">See a home in person</p>
            <p className="mt-0.5 text-[12px] leading-[1.45] text-ink/55">Pick a project and a time that suits you.</p>
            <BookVisitButton onClick={onNavigate} className="btn-pill btn-forest mt-3 w-full justify-center">
              Book a visit
            </BookVisitButton>
          </div>
        </div>
      </div>
    </div>
  );
}
