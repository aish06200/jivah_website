import { notFound } from "next/navigation";
import { ProjectConstructionProgressSection } from "@/components/project/ProjectConstructionProgressSection";
import { ProjectDetailHero } from "@/components/project/ProjectDetailHero";
import { ProjectFeaturedSection } from "@/components/project/ProjectFeaturedSection";
import { ProjectFloorPlansSection } from "@/components/project/ProjectFloorPlansSection";
import { ProjectLifestyleSection } from "@/components/project/ProjectLifestyleSection";
import { ProjectLocationSection } from "@/components/project/ProjectLocationSection";
import { ProjectSitePlanSection } from "@/components/project/ProjectSitePlanSection";
import { projects } from "@/lib/data";
import { uniqueImages } from "@/lib/project";
import type { Project } from "@/lib/types";

const FIGMA_SITE_PLAN = "/images/figma/project-detail/site-plan.jpg";

function projectSitePlanImage(slug: string, fallback: string): string {
  return slug === "jivah-greens-nashik" ? FIGMA_SITE_PLAN : fallback;
}

/** Lifestyle grid: the project's own gallery (hero excluded), else whatever images it has. */
function projectLifestyleImages(project: Project): string[] {
  const gallery = project.gallery.filter((src) => src !== project.image);
  return gallery.length >= 4 ? gallery.slice(0, 6) : uniqueImages(project).slice(0, 4);
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.name ?? "Project" };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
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
