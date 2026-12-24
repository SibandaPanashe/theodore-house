import { Link, useLocation } from "react-router-dom"
import { CONTACT } from "../data/rooms"
import { SocialLinks } from "./SocialIcons"

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/gallery", label: "Gallery" },
  { to: "/amenities", label: "Services & Amenities" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <>
      <div className="bg-stark-black text-stark-white border-b border-stark-white/15">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-2 flex items-center justify-between text-body-sm gap-2">
          <div className="flex items-center gap-3 md:gap-gutter-lg">
            <a href={`tel:${CONTACT.phone}`} className="inline-flex items-center gap-1.5 tabular-nums hover:opacity-80">
              <span className="material-symbols-outlined text-body-md">call</span>
              <span className="hidden sm:inline">{CONTACT.phoneDisplay} (WhatsApp)</span>
              <span className="sm:hidden">{CONTACT.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-dark-secondary">
              <span className="material-symbols-outlined text-body-md">location_on</span>
              {CONTACT.location}
            </span>
          </div>
          <SocialLinks className="flex items-center gap-3" />
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-charcoal-deep/75 backdrop-blur-md border-b border-stark-white/15 text-stark-white">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-lg">
          <Link to="/" className="font-headline text-headline-sm">Theodore House</Link>

          <nav className="hidden md:flex items-center gap-gutter-lg" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={
                  pathname === l.to
                    ? "font-label text-label-lg text-stark-white border-b border-stark-white pb-0.5"
                    : "font-label text-label-lg text-dark-secondary hover:text-stark-white transition-colors"
                }
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-gutter-md shrink-0">
            <Link
              to="/chatbot"
              aria-label="Open Concierge Chatbot"
              className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-stark-white/15 border border-stark-white/30 hover:bg-stark-white/25 transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg">smart_toy</span>
            </Link>
            <Link
              to="/rooms"
              className="inline-flex items-center justify-center px-3 md:px-5 py-2 md:py-2.5 rounded bg-stark-white text-stark-black font-label text-label-sm md:text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
