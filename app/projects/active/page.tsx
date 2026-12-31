import { ProjectsCatalogView } from "@/components/projects/ProjectsCatalogView";

export const metadata = {
  title: "Active projects",
  description:
    "Manor Garden in Dankuni and Eco Ganga in Konnagar: two and three-bedroom homes, with prices, sizes and possession dates.",
};

export default function ActiveProjectsPage() {
  return <ProjectsCatalogView variant="active" />;
}
