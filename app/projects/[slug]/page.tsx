import { notFound } from "next/navigation";
import { ProjectConstructionProgressSection } from "@/components/project/ProjectConstructionProgressSection";
import { ProjectDetailHero } from "@/components/project/ProjectDetailHero";
import { ProjectFeaturedSection } from "@/components/project/ProjectFeaturedSection";
import { ProjectFloorPlansSection } from "@/components/project/ProjectFloorPlansSection";
import { ProjectLifestyleSection } from "@/components/project/ProjectLifestyleSection";
import { ProjectLocationSection } from "@/components/project/ProjectLocationSection";
import { ProjectSitePlanSection } from "@/components/project/ProjectSitePlanSection";
import { projects } from "@/lib/data";
import { LegacyProjectRedirect } from "@/components/LegacyProjectRedirect";
import { uniqueImages } from "@/lib/project";
import type { Project } from "@/lib/types";

const FIGMA_SITE_PLAN = "/images/figma/project-detail/site-plan.jpg";

function projectSitePlanImage(slug: string, fallback: string): string {
  return slug === "downtown-enclave" ? FIGMA_SITE_PLAN : fallback;
}

/** Lifestyle grid: the project's own gallery (hero excluded), else whatever images it has. */
function projectLifestyleImages(project: Project): string[] {
  const gallery = project.gallery.filter((src) => src !== project.image);
  return gallery.length >= 4 ? gallery.slice(0, 6) : uniqueImages(project).slice(0, 4);
}

/** 24 Dec: project addresses renamed from the old placeholder slugs; the old ones still resolve and redirect. */
const LEGACY_SLUGS: Record<string, string> = {
  "jivah-gardens-nagpur": "manor-garden",
  "jivah-grove-nashik": "eco-ganga",
  "jivah-courtyard-pune": "the-signature",
  "jivah-greens-nashik": "downtown-enclave",
};

export function generateStaticParams() {
  return [...projects.map((p) => ({ slug: p.slug })), ...Object.keys(LEGACY_SLUGS).map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === (LEGACY_SLUGS[slug] ?? slug));
  return { title: project?.name ?? "Project" };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (LEGACY_SLUGS[slug]) {
    const target = projects.find((p) => p.slug === LEGACY_SLUGS[slug]);
    return <LegacyProjectRedirect to={LEGACY_SLUGS[slug]} name={target?.name ?? "the project"} />;
  }
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const heroImage = project.image;
  const sitePlanImage = projectSitePlanImage(project.slug, project.image);
  const lifestyleImages = projectLifestyleImages(project);
  return (
    <article className="overflow-x-clip bg-white">
      <ProjectDetailHero
        project={project}
        heroImage={heroImage}
        imageClass={project.imageClass}
      />

      <ProjectLifestyleSection project={project} images={lifestyleImages} />

      {project.floorPlans?.length ? (
        <ProjectFloorPlansSection plans={project.floorPlans} />
      ) : null}

      {project.featured ? (
        <ProjectFeaturedSection project={project} featured={project.featured} />
      ) : null}

      <ProjectLocationSection project={project} />

      {project.downloads.length > 0 ? (
        <ProjectSitePlanSection project={project} sitePlanImage={sitePlanImage} />
      ) : null}

      <ProjectConstructionProgressSection project={project} />

    </article>
  );
}
