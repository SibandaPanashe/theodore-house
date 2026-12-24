import { Link } from "react-router-dom"
import BookingBar from "../components/BookingBar"
import RoomCard from "../components/RoomCard"
import { rooms } from "../data/rooms"
import { IMG } from "../data/images"

const amenities = [
  { icon: "wifi", label: "High-Speed Wi-Fi" },
  { icon: "water_drop", label: "Geyser Hot Water" },
  { icon: "local_parking", label: "Free Gated Parking" },
  { icon: "solar_power", label: "24/7 Solar Backup" },
  { icon: "kitchen", label: "Working Kitchen" },
]

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[560px] md:min-h-[680px] flex items-end pb-12 md:pb-16 pt-16 md:pt-24 overflow-hidden">
        <img src={IMG.hero} alt="Theodore House" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stark-black via-stark-black/60 to-stark-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-lg w-full flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-stark-white text-balance">
              Book Your Stay in Marlborough
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-dark-secondary text-pretty max-w-prose">
              Architectural monochrome calm in northern Harare. Uninterrupted solar backup, hot water geysers, and private suites tailored for discerning stays.
            </p>
          </div>
          <BookingBar />
        </div>
      </section>

      <section className="bg-stark-black text-stark-white border-y border-stark-white/15 py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-gutter-lg">
          {amenities.map((a) => (
            <div key={a.label} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-title-lg">{a.icon}</span>
              <span className="font-label text-label-sm md:text-label-lg">{a.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-gutter-lg md:mb-gutter-xl">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">Accommodations</h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose">
              Three distinct residences crafted in stark monochrome, each equipped with solar power and private access.
            </p>
          </div>
          <Link to="/rooms" className="font-label text-label-lg text-stark-black border-b border-stark-black pb-0.5 whitespace-nowrap hover:opacity-70">
            View All Suites
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
        </div>
      </section>

      <section className="pb-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="relative rounded-lg overflow-hidden min-h-[280px] md:min-h-[420px] flex items-center justify-center text-center">
          <img src={IMG.tour} alt="3D Tour Preview" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-stark-black/60" />
          <div className="relative z-10 max-w-xl mx-auto p-gutter-lg md:p-gutter-xl rounded-md bg-charcoal-deep/80 backdrop-blur-md border border-stark-white/30 text-stark-white flex flex-col items-center gap-gutter-md">
            <Link to="/gallery" aria-label="Launch 3D Virtual Tour"
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-stark-white/20 backdrop-blur-md border border-stark-white/40 flex items-center justify-center hover:bg-stark-white hover:text-stark-black transition-colors">
              <span className="material-symbols-outlined text-headline-md md:text-headline-lg">play_arrow</span>
            </Link>
            <h2 className="font-headline text-headline-sm md:text-headline-lg">Explore in 3D</h2>
            <p className="font-body text-body-md">
              Walk through the Main House and garden cottages in interactive 360° before you reserve.
            </p>
            <Link to="/gallery"
              className="px-6 py-3 rounded bg-stark-white text-stark-black font-label text-label-lg hover:bg-light-surface-container transition-colors">
              Launch Virtual Tour
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
