import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";

/** Project tabs, used on the homepage and on /projects/active, /delivered and /upcoming (25 Dec: user - "redesign the whole
 *  project section", tabs including Sold out, name and price at the top, more property detail). */
export type ShowcaseTab = "active" | "sold-out" | "upcoming";

export const SHOWCASE_TABS: { id: ShowcaseTab; label: string; href: string }[] = [
  { id: "active", label: "Active", href: "/projects/active/" },
  { id: "sold-out", label: "Sold out", href: "/projects/delivered/" },
  { id: "upcoming", label: "Upcoming", href: "/projects/upcoming/" },
];

export type ShowcaseProject = {
  slug: string;
  name: string;
  tag: string;
  price: string | null;
  /** Short place name for the tag on the photo */
  place: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  facts: { label: string; value: string }[];
  soldOut: boolean;
};

type Entry = Pick<ShowcaseProject, "tag" | "place" | "image" | "imageAlt"> & {
  size?: string;
  total: string;
  imageClass?: string;
  soldOut?: boolean;
  possession?: string;
};

/** What the cards add to lib/data.ts. Sizes and totals come from the project records there. */
const ENTRIES: Record<string, Entry> = {
  "manor-garden": {
    // PLACEHOLDER share sold (25 Dec: user - "make up some tags like that"). Replace with the real figure before this goes live.
    tag: "60% sold out",
    place: "Dankuni, Hooghly",
    image: "/images/projects/manor-garden/front.jpg",
    imageAlt: "Manor Garden across its lawn in the evening sun",
    size: "855–1,080 sq ft",
    total: "268, in four towers",
  },
  "eco-ganga": {
    // PLACEHOLDER share sold, as above
    tag: "90% sold out",
    place: "Konnagar, Hooghly",
    image: "/images/projects/eco-ganga/front.jpg",
    imageAlt: "Eco Ganga at dusk, lights on in the homes and shops",
    size: "1,092–1,434 sq ft",
    total: "24, in one G+5 block",
    possession: "Ready now",
  },
  "the-signature": {
    tag: "Sold out",
    soldOut: true,
    place: "Behala, Kolkata",
    image: "/images/projects/the-signature/named.jpg",
    imageAlt: "The Signature in Behala at dusk, its name in letters along the roof",
    total: "58, over 11 storeys",
  },
  "downtown-enclave": {
    tag: "Sold out",
    soldOut: true,
    place: "Tamluk, Purba Medinipur",
    image: "/images/stories/downtown-enclave-render.jpg",
    imageAlt: "Downtown Enclave in Tamluk",
    total: "120 homes, 241 commercial units",
  },
};

const TAB_SLUGS: Record<ShowcaseTab, string[]> = {
  active: ["manor-garden", "eco-ganga"],
  "sold-out": ["the-signature", "downtown-enclave"],
  upcoming: projects.filter((p) => p.status === "upcoming").map((p) => p.slug),
};

function toShowcase(slug: string): ShowcaseProject {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Missing project: ${slug}`);
  const entry = ENTRIES[slug];
  const price = /\d/.test(project.startingPrice) ? project.startingPrice.replace(/\s*onwards$/i, "") : null;
  const facts: ShowcaseProject["facts"] = [
    { label: "Homes", value: project.typology },
    // Sold-out cards stay short (25 Dec: user - "compact a bit"). No amenities, nearby or RERA rows on any card (user removed them);
    // the registration number is on the project page and /rera.
    ...(entry && !entry.soldOut ? [{ label: "Sizes", value: entry.size ?? "On request" }] : []),
    ...(entry ? [{ label: "Total", value: entry.total }] : []),
    { label: entry?.soldOut ? "Completed" : "Possession", value: entry?.possession ?? project.possession },
  ];
  return {
    slug,
    name: project.name,
    tag: entry?.tag ?? "Coming soon",
    price: entry?.soldOut ? null : price,
    place: entry?.place ?? project.location,
    excerpt: project.excerpt,
    image: entry?.image ?? project.cardImage ?? project.image,
    imageAlt: entry?.imageAlt ?? project.name,
    imageClass: entry?.imageClass ?? "object-center",
    facts,
    soldOut: entry?.soldOut ?? false,
  };
}

export const showcaseProjects: Record<ShowcaseTab, ShowcaseProject[]> = {
  active: TAB_SLUGS.active.map(toShowcase),
  "sold-out": TAB_SLUGS["sold-out"].map(toShowcase),
  upcoming: TAB_SLUGS.upcoming.map(toShowcase),
};
