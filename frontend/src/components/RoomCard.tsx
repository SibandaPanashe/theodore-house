import { Link } from "react-router-dom"
import type { Room } from "../data/rooms"

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-charcoal-deep/75 backdrop-blur-md border border-stark-white/30 text-stark-white font-label text-label-sm tabular-nums">
            ${room.price} / night
          </div>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-light-on-surface">{room.name}</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{room.blurb}</p>
          <div className="flex items-center gap-gutter-md pt-2 text-light-on-surface-variant font-body text-body-sm">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-title-md">bed</span> {room.beds} Beds
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-title-md">bathtub</span> {room.baths}
            </span>
          </div>
        </div>
      </div>
      <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
        <span className="font-title text-title-md text-light-on-surface tabular-nums">${room.price} / night</span>
        <Link to="/rooms" className="px-5 py-2.5 rounded bg-stark-black text-stark-white font-label text-label-lg hover:bg-light-primary-container transition-colors">
          Book Now
        </Link>
      </footer>
    </article>
  )
}
