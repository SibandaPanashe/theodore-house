import { useNavigate } from "react-router-dom"

export default function BookingBar() {
  const nav = useNavigate()
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); nav("/rooms") }}
      className="w-full bg-charcoal-deep/75 backdrop-blur-md border border-stark-white/30 rounded-md p-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end text-stark-white"
    >
      <label className="md:col-span-3 flex flex-col gap-1.5">
        <span className="font-label text-label-sm">Check-in</span>
        <input type="date" defaultValue="2026-12-28"
          className="w-full rounded bg-charcoal-deep/60 border border-stark-white/25 px-3 py-2.5 font-body text-body-md text-stark-white focus:border-stark-white focus:ring-0" />
      </label>
      <label className="md:col-span-3 flex flex-col gap-1.5">
        <span className="font-label text-label-sm">Check-out</span>
        <input type="date" defaultValue="2026-12-31"
          className="w-full rounded bg-charcoal-deep/60 border border-stark-white/25 px-3 py-2.5 font-body text-body-md text-stark-white focus:border-stark-white focus:ring-0" />
      </label>
      <label className="md:col-span-3 flex flex-col gap-1.5">
        <span className="font-label text-label-sm">Accommodation</span>
        <select className="w-full rounded bg-charcoal-deep/60 border border-stark-white/25 px-3 py-2.5 font-body text-body-md text-stark-white focus:border-stark-white focus:ring-0">
          <option>Main House 3-Bed ($150)</option>
          <option>2-Bed Cottage ($120)</option>
          <option>1-Bed Cottage ($100)</option>
        </select>
      </label>
      <label className="md:col-span-1 flex flex-col gap-1.5">
        <span className="font-label text-label-sm">Guests</span>
        <select className="w-full rounded bg-charcoal-deep/60 border border-stark-white/25 px-3 py-2.5 font-body text-body-md text-stark-white focus:border-stark-white focus:ring-0">
          <option>2</option><option>1</option><option>4</option><option>6</option>
        </select>
      </label>
      <div className="md:col-span-2">
        <button type="submit"
          className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-stark-white text-stark-black font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors">
          Check Availability
        </button>
      </div>
    </form>
  )
}
