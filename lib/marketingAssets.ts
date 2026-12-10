import type { BrandAsset } from "@/lib/brandAssets";

/** Homepage hero and active-project card photography */
export const marketingAssets: BrandAsset[] = [
  {
    title: "Homepage hero",
    description: "“Better living where you belong.” background",
    path: "/images/hero.jpg",
    filename: "jivah-homepage-hero.jpg",
    type: "JPG",
  },
  {
    title: "Active project — Jivah Ganges",
    description: "Homepage active projects card (Konnagar)",
    path: "/images/figma/project-1.jpg",
    filename: "jivah-active-project-ganges.png",
    type: "PNG",
  },
  {
    title: "Active project — Manor Garden",
    description: "Homepage active projects card (Dankuni)",
    path: "/images/figma/project-2.jpg",
    filename: "jivah-active-project-gardens.png",
    type: "PNG",
  },
];

export const marketingAssetsZip = {
  path: "/downloads/jivah-homepage-imagery.zip",
  filename: "jivah-homepage-imagery.zip",
  label: "Download all homepage imagery (ZIP)",
};
