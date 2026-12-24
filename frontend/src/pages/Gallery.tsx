import { useState } from "react"
import { Link } from "react-router-dom"
import { IMG } from "../data/images"

type Item = { src: string; label: string; cat: "main" | "2bed" | "1bed" | "exterior" | "amenities" }

const items: Item[] = [
  { src: IMG.mainHouse, label: "Main House Bedroom", cat: "main" },
  { src: IMG.mainHouse2, label: "Main House Second Angle", cat: "main" },
  { src: IMG.lounge, label: "Lounge & Seating Area", cat: "main" },
  { src: IMG.dining, label: "Dining & Fireplace", cat: "main" },
  { src: IMG.cottage2, label: "2-Bedroom Cottage", cat: "2bed" },
  { src: IMG.cottage1, label: "1-Bedroom Cottage", cat: "1bed" },
  { src: IMG.bathShower, label: "Bathroom — Shower", cat: "amenities" },
  { src: IMG.bathVanity, label: "Bathroom — Vanity & Mirror", cat: "amenities" },
  { src: IMG.bathToilet, label: "Bathroom — Toilet & Basin", cat: "amenities" },
  { src: IMG.garden, label: "Garden & Courtyard", cat: "exterior" },
  { src: IMG.house, label: "Theodore House Exterior", cat: "exterior" },
]

const filters: { key: "all" | Item["cat"]; label: string }[] = [
  { key: "all", label: "All" },
  { key: "main", label: "Main House" },
  { key: "2bed", label: "2-Bed Cottage" },
  { key: "1bed", label: "1-Bed Cottage" },
  { key: "exterior", label: "Exterior" },
  { key: "amenities", label: "Amenities" },
]

export default function Gallery() {
  const [active, setActive] = useState<"all" | Item["cat"]>("all")
  const [tourSrc, setTourSrc] = useState(IMG.tour)
  const [tourLabel, setTourLabel] = useState("Main House — Living Lounge (360°)")

  const visible = active === "all" ? items : items.filter((i) => i.cat === active)

  return (
    <main className="bg-light-surface">
      <section className="bg-stark-black text-stark-white pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-stark-white">
                Gallery &amp; 3D Virtual Tour
              </h1>
              <p className="font-body text-body-md text-dark-secondary mt-1">
                Interactive 360° room walkthrough and architectural photography.
              </p>
            </div>
            <span className="font-mono text-mono-md text-dark-secondary">360° PANORAMA · INTERACTIVE</span>
          </div>

          <div className="relative rounded-lg overflow-hidden min-h-[360px] md:min-h-[500px] border border-stark-white/20 flex flex-col justify-between">
            <img src={tourSrc} alt="360 Virtual Tour" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-stark-black/80 via-transparent to-stark-black/40" />

            <div className="relative z-10 p-gutter-md md:p-gutter-lg flex items-center justify-between flex-wrap gap-2">
              <span className="px-4 py-1.5 rounded-full bg-charcoal-deep/80 backdrop-blur-md border border-stark-white/30 font-label text-label-sm">
                {tourLabel}
              </span>
              <div className="flex items-center gap-2">
                <button onClick={() => alert("Hotspot: 24/7 Solar Inverter & Backup System")}
                  className="px-3 py-1.5 rounded-full bg-charcoal-deep/80 backdrop-blur-md border border-stark-white/30 font-label text-label-sm hover:bg-stark-white hover:text-stark-black transition-colors">
                  + Solar Lighting
                </button>
                <button onClick={() => alert("Hotspot: Garden & Courtyard Access")}
                  className="px-3 py-1.5 rounded-full bg-charcoal-deep/80 backdrop-blur-md border border-stark-white/30 font-label text-label-sm hover:bg-stark-white hover:text-stark-black transition-colors">
                  + Garden Access
                </button>
              </div>
            </div>

            <div className="relative z-10 p-gutter-md md:p-gutter-lg">
              <div className="bg-charcoal-deep/75 backdrop-blur-md border border-stark-white/30 rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center gap-2">
                  <button onClick={() => { setTourSrc(IMG.tour); setTourLabel("Main House — Living Lounge (360°)") }}
                    className="px-4 py-2 rounded bg-stark-white text-stark-black font-label text-label-sm">Main House</button>
                  <button onClick={() => { setTourSrc(IMG.cottage2); setTourLabel("2-Bedroom Cottage (360°)") }}
                    className="px-4 py-2 rounded bg-stark-white/15 border border-stark-white/25 font-label text-label-sm hover:bg-stark-white/25">2-Bed Cottage</button>
                  <button onClick={() => { setTourSrc(IMG.cottage1); setTourLabel("1-Bedroom Cottage (360°)") }}
                    className="px-4 py-2 rounded bg-stark-white/15 border border-stark-white/25 font-label text-label-sm hover:bg-stark-white/25">1-Bed Cottage</button>
                </div>
                <div className="flex items-center gap-3">
                  <button aria-label="Toggle Fullscreen"
                    className="w-10 h-10 rounded bg-stark-white/15 border border-stark-white/25 inline-flex items-center justify-center hover:bg-stark-white/25">
                    <span className="material-symbols-outlined text-title-lg">fullscreen</span>
                  </button>
                  <Link to="/rooms" className="px-5 py-2.5 rounded bg-stark-white text-stark-black font-label text-label-lg">
                    Book This Room
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-headline-md text-light-on-surface">Property Photography</h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f.key} onClick={() => setActive(f.key)}
                className={active === f.key
                  ? "px-4 py-2 rounded-full bg-stark-black text-stark-white font-label text-label-sm"
                  : "px-4 py-2 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:border-stark-black"}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
          {visible.map((it) => (
            <div key={it.label} className="group relative rounded-md overflow-hidden aspect-[4/3]">
              <img src={it.src} alt={it.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-charcoal-deep/75 backdrop-blur-md border border-stark-white/30 text-stark-white font-label text-label-sm">
                {it.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
