import { Link } from "react-router-dom"
import { CONTACT } from "../data/rooms"
import { SocialLinks } from "./SocialIcons"

export default function Footer() {
  return (
    <footer className="bg-stark-black text-stark-white border-t border-stark-white/15 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-lg md:gap-gutter-xl">
        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <span className="font-headline text-headline-sm">Theodore House</span>
          <p className="font-body text-body-md text-dark-secondary max-w-sm">
            Modern monochrome bed and breakfast in Marlborough, Harare. Solar-backed comfort and quiet architectural luxury.
          </p>
          <SocialLinks className="flex items-center gap-3 pt-2" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm uppercase tracking-wider text-dark-secondary">Navigation</span>
          <Link to="/rooms" className="font-body text-body-md hover:underline">Rooms &amp; Rates</Link>
          <Link to="/gallery" className="font-body text-body-md hover:underline">Gallery &amp; 3D Tour</Link>
          <Link to="/amenities" className="font-body text-body-md hover:underline">Services &amp; Amenities</Link>
          <Link to="/contact" className="font-body text-body-md hover:underline">Contact</Link>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm uppercase tracking-wider text-dark-secondary">Direct Concierge</span>
          <a href={`tel:${CONTACT.phone}`} className="font-body text-body-md tabular-nums hover:underline">
            {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"
             className="font-body text-body-md hover:underline">
            WhatsApp us
          </a>
          <span className="font-body text-body-sm text-dark-secondary">Marlborough, Harare, Zimbabwe</span>
          <Link to="/admin" className="font-label text-label-sm text-dark-secondary hover:text-stark-white pt-2">Staff Portal</Link>
        </div>
      </div>
    </footer>
  )
}
