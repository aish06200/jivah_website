import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import type { ShowcaseTab } from "@/lib/projectShowcase";
import type { ProjectsCatalogVariant } from "@/lib/projectsCatalogConfig";

const TAB: Record<ProjectsCatalogVariant, ShowcaseTab> = {
  active: "active",
  delivered: "sold-out",
  upcoming: "upcoming",
};

/** 25 Dec: the tall photo banner is gone, so project names show as soon as the page opens. Same cards as the homepage. */
export function ProjectsCatalogView({ variant }: { variant: ProjectsCatalogVariant }) {
  return <ProjectsShowcase page={TAB[variant]} />;
}
