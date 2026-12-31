import { ArrowUpRight } from "@/components/Arrows";
import { BookVisitButton } from "@/components/BookVisitDialog";

/** Phones only (25 Dec: user - take Enquire Now out of the nav and keep it at the bottom, as on Rustomjee's mobile site).
 *  Its height is --enquire-bar in globals.css; the footer, hero and Ask Jivah button leave room for it.
 *  Filled in the darker brand orange so the white label stays readable. */
export function EnquireBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[47] h-[var(--enquire-bar)] bg-[#b9572a] pb-[env(safe-area-inset-bottom)] md:hidden">
      <BookVisitButton className="flex h-[50px] w-full items-center justify-center gap-2 text-[15px] font-medium text-white">
        Enquire Now <ArrowUpRight />
      </BookVisitButton>
    </div>
  );
}
