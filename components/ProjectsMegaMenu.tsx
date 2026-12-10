import Link from "next/link";
import { projects } from "@/lib/data";
import type { ProjectStatus } from "@/lib/types";

const statusLinks: { href: string; label: string; status: ProjectStatus }[] = [
  { href: "/projects/active/", label: "Active", status: "ongoing" },
  { href: "/projects/delivered/", label: "Delivered", status: "completed" },
  { href: "/projects/upcoming/", label: "Upcoming", status: "upcoming" },
];

/** Order of projects under "Signature Homes" in the desktop and mobile menus. */
const SIGNATURE_HOME_SLUGS = [
  "jivah-greens-nashik", // Downtown Enclave
  "jivah-courtyard-pune", // The Signature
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

/** Secondary line under a project name: partnership credit (if any) and address. */
function projectSubline(project: (typeof projects)[number]) {
  return project.credit ? `${project.credit} · ${project.location}` : project.location;
}

export { signatureHomes, statusLinks, projectSubline, ProjectTag };

type Props = {
  onNavigate?: () => void;
};

export function ProjectsMegaMenu({ onNavigate }: Props) {
  return (
    <div className="px-[clamp(1.5rem,5.5vw,5rem)] py-10 md:py-12">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)] md:gap-16 lg:gap-20">
        <div>
          <p className="border-b border-ink/15 pb-3 text-[11px] font-medium tracking-[0.16em] text-ink/55 uppercase">
            Signature Homes
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {signatureHomes.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}/`}
                  onClick={onNavigate}
                  className="group block transition-opacity hover:opacity-60"
                >
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <span className="text-[18px] font-medium leading-[1.25] tracking-[-0.02em] text-ink md:text-[20px]">
                      {project.name}
                    </span>
                    <ProjectTag slug={project.slug} />
                  </span>
                  <span className="mt-2 block max-w-[34ch] text-[14px] leading-[1.5] text-ink/60">
                    {projectSubline(project)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="border-b border-ink/15 pb-3 text-[11px] font-medium tracking-[0.16em] text-ink/55 uppercase">
            All Projects
          </p>
          <ul className="mt-8 space-y-5">
            {statusLinks.map((item) => (
              <li key={item.status}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="text-[18px] font-medium leading-[1.25] tracking-[-0.02em] text-ink transition-opacity hover:opacity-60 md:text-[20px]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
