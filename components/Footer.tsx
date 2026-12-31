import Link from "next/link";
import { Logo } from "./Logo";
import { offices } from "@/lib/data";

const extraLinks = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/about", label: "About us" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

const socials = [
  { label: "Instagram", icon: InstagramIcon },
  { label: "Facebook", icon: FacebookIcon },
  { label: "X", icon: XIcon },
  { label: "YouTube", icon: YouTubeIcon },
] as const;

const headOffice = offices[0];

export function Footer() {
  return (
    <footer className="bg-white px-3 pb-[calc(var(--enquire-bar)+12px)] pt-3 md:px-5 md:pb-5 md:pt-4">
      <div className="overflow-hidden bg-forest text-white ">
        {/* Phones and tablets: the brand block across the top, links and contact side by side under it; three columns from md (tablet) */}
        <div className="relative z-10 site-pad grid grid-cols-2 gap-x-6 gap-y-10 pb-10 pt-10 sm:gap-x-10 md:grid-cols-3 md:items-start md:gap-x-10 md:pb-14 md:pt-14 lg:gap-16 lg:pb-16 lg:pt-16">
          <div className="col-span-2 max-w-[40ch] md:col-span-1 md:max-w-[36ch]">
            <Logo footer />
            <p className="footer-body mt-5 text-[15px] text-white/80 md:mt-6 md:text-[16px]">
              Thoughtful homes in the towns families already love, close to the people who matter most.
            </p>
            <ul className="mt-6 flex gap-2.5 md:mt-7" aria-hidden="true">
              {socials.map((item) => (
                <li key={item.label}>
                  <span className="flex size-8 items-center justify-center bg-white text-ink">
                    <item.icon />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="min-w-0">
            <p className="footer-kicker text-[12px] font-medium uppercase">Extra links</p>
            <ul className="footer-body mt-4 space-y-2.5 text-[14px] text-white/70 md:mt-5 md:space-y-3 md:text-[15px]">
              {extraLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-opacity hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <p className="footer-kicker text-[12px] font-medium uppercase">Contact</p>
            <ul className="footer-body mt-4 space-y-2.5 text-[14px] text-white/70 md:mt-5 md:space-y-3 md:text-[15px]">
              <li className="max-w-[30ch]">{headOffice.address}</li>
              {headOffice.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition-opacity hover:text-white">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="transition-opacity hover:text-white">
                  Write to us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.5-1.3h1V3h-2.2C12.3 3 11 4.5 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.6 3H20.4L13.9 10.4 21.7 21h-6.3l-4.4-6.5L6 21H3.2l7-8L2.6 3h6.5l4 5.9L17.6 3Zm-1.1 16.2h1.6L7.6 4.7H6L16.5 19.2Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6ZM10 15.5v-6.6l5.5 3.3-5.5 3.3Z" />
    </svg>
  );
}
