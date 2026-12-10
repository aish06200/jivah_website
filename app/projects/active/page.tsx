import { ProjectsCatalogView } from "@/components/projects/ProjectsCatalogView";
import { projects } from "@/lib/data";

export const metadata = {
  title: "Active projects",
  description:
    "Manor Garden, Dankuni — 2 & 3 BHK homes under construction off the Durgapur Expressway, co-developed by Jivah.",
};

export default function ActiveProjectsPage() {
  return <ProjectsCatalogView variant="active" allProjects={projects} />;
}
