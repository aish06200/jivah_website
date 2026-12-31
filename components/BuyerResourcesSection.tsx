import { Reveal } from "@/components/Reveal";
import { StoriesCarousel } from "@/components/StoriesCarousel";
import { stories } from "@/lib/data";

/* 24 Dec: user - "add the property images instead of the j on top". Each card now opens on a photo of the building of a delivered Jivah
 * project (user: "use actual property pics the building"; then "make the images prettier and look like renders" -
 * Gemini renders of the same three buildings) that fits the quote, and names that project (the old place lines were placeholders: Nashik, Solapur, Pune). */
const HOME_STORY_PLACES = [
  { image: "/images/stories/signature-render.jpg", place: "The Signature · Behala", portrait: "/images/stories/caricature-couple.jpg" },
  { image: "/images/stories/downtown-enclave-render.jpg", place: "Downtown Enclave · Tamluk", portrait: "/images/stories/caricature-man.jpg" },
  { image: "/images/stories/eco-ganga-render.jpg", place: "Eco Ganga · Konnagar", portrait: "/images/stories/caricature-woman.jpg" },
];

// 11 Dec: user removed the photo portraits; 25 Dec: user - "add a few caricatures for them, like a PFP". Drawn, not photos.
export function BuyerResourcesSection() {
  const journal = stories.slice(0, 3).map((story, i) => ({
    slug: story.slug,
    person: story.person,
    excerpt: story.excerpt,
    category: HOME_STORY_PLACES[i]?.place ?? story.category,
    image: HOME_STORY_PLACES[i]?.image ?? story.image,
    portrait: HOME_STORY_PLACES[i]?.portrait,
  }));

  return (
    <section id="resources" className="bg-white py-[var(--section-space)]">
      <Reveal className="site-pad">
        <h2 className="section-heading text-ink">Hear from our residents</h2>
        <p className="body-lede mt-4 max-w-[34rem] text-[15px] text-muted md:mt-5 md:text-[17px]">
          A home is only finished once a family has made it their own. Here is how life feels after the move.
        </p>
      </Reveal>

      <StoriesCarousel stories={journal} />

    </section>
  );
}
