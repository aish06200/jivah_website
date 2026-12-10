import Link from "next/link";
import { withBase } from "@/lib/base";

export function Logo({
  light = false,
  footer = false,
}: {
  light?: boolean;
  footer?: boolean;
}) {
  if (footer) {
    return (
      <Link
        href="/"
        className="relative block h-10 w-[126px] shrink-0 leading-none no-underline notranslate md:h-12 md:w-[151px]"
        aria-label="Jivah Realty home"
      >
        <img
          src={withBase("/images/figma/logo-nav-lockup.png")}
          alt=""
          width={585}
          height={186}
          className="absolute inset-0 h-full w-full object-contain object-left brightness-0 invert"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="relative block h-[32px] w-[101px] shrink-0 no-underline notranslate md:h-[36px] md:w-[113px]"
      aria-label="Jivah Realty home"
    >
      <img
        src={withBase("/images/figma/logo-nav-lockup.png")}
        alt=""
        width={585}
        height={186}
        className="absolute inset-0 h-full w-full object-contain object-left"
      />
    </Link>
  );
}
