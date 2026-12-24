import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { getRooms, getAvailability, createBooking, type Room } from "../lib/api"
import { rooms as staticRooms } from "../data/rooms"

export default function Rooms() {
  const [params, setParams] = useSearchParams()
  const [liveRooms, setLiveRooms] = useState<Room[]>([])
  const [roomsError, setRoomsError] = useState<string | null>(null)

  const checkIn = params.get("check_in") || ""
  const checkOut = params.get("check_out") || ""
  const roomSlug = params.get("room") || "main-house"
  const guests = Number(params.get("guests") || 2)

  const [unavailable, setUnavailable] = useState<{ start: string; end: string; type: string }[]>([])
  const [availStatus, setAvailStatus] = useState<"idle" | "loading" | "ok" | "taken" | "error">("idle")
  const [form, setForm] = useState({ name: "", email: "", phone: "" })
  const [booking, setBooking] = useState<{ reference: string; total_cents: number; expires_at: string; guest_token: string } | null>(null)
  const [bookingError, setBookingError] = useState<string | null>(null)

  // Load rooms from API
  useEffect(() => {
    getRooms()
      .then((r) => setLiveRooms(r))
      .catch((e) => setRoomsError(e.message || "Could not load rooms from API"))
  }, [])

  // Load availability whenever dates/room change
  useEffect(() => {
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setAvailStatus("idle")
      setUnavailable([])
      return
    }
    setAvailStatus("loading")
    getAvailability(roomSlug, checkIn, checkOut)
      .then((d) => {
        setUnavailable(d.unavailable)
        setAvailStatus(d.unavailable.length > 0 ? "taken" : "ok")
      })
      .catch(() => {
        setAvailStatus("error")
        setUnavailable([])
      })
  }, [roomSlug, checkIn, checkOut])

  function updateQuery(updates: Record<string, string>) {
    const next = new URLSearchParams(params)
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v)
      else next.delete(k)
    })
    setParams(next, { replace: true })
  }

  async function handleBook(e: React.FormEvent) {
    e.preventDefault()
    setBookingError(null)
    try {
      const res = await createBooking({
        room: roomSlug,
        check_in: checkIn,
        check_out: checkOut,
        guests,
        ...form,
      })
      setBooking(res)
    } catch (err: any) {
      setBookingError(err.message || "Booking failed")
    }
  }

  return (
    <main className="bg-light-surface">
      <section className="bg-stark-black text-stark-white pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg mb-2">
            Residences &amp; Suites
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-dark-secondary max-w-2xl">
            Each residence includes 24/7 solar power, hot water geyser, high-speed Wi-Fi, working kitchen, and gated parking.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">

        {/* Live booking panel */}
        <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Check Availability &amp; Book</h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm">Check-in</span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => updateQuery({ check_in: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm">Check-out</span>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => updateQuery({ check_out: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
            <label className="md:col-span-4 flex flex-col gap-1">
              <span className="font-label text-label-sm">Room</span>
              <select
                value={roomSlug}
                onChange={(e) => updateQuery({ room: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              >
                {(liveRooms.length > 0
                  ? liveRooms.map((r) => ({ slug: r.slug, label: `${r.name} — $${r.nightly_cents / 100}/night` }))
                  : staticRooms.map((r) => ({ slug: r.id, label: `${r.name} — $${r.price}/night` }))
                ).map((r) => (
                  <option key={r.slug} value={r.slug}>{r.label}</option>
                ))}
              </select>
            </label>
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-sm">Guests</span>
              <input
                type="number"
                min={1}
                max={6}
                value={guests}
                onChange={(e) => updateQuery({ guests: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
          </div>

          {/* Status line */}
          {checkIn && checkOut && (
            <div className="font-body text-body-sm">
              {availStatus === "loading" && <span className="text-light-on-surface-variant">Checking availability…</span>}
              {availStatus === "ok" && <span className="text-success">✓ Available for {checkIn} → {checkOut}</span>}
              {availStatus === "taken" && (
                <span className="text-light-error">
                  ✗ Dates unavailable: {unavailable.map((u) => `${u.start} → ${u.end}`).join(", ")}
                </span>
              )}
              {availStatus === "error" && <span className="text-light-error">Could not check availability — is the backend running on :8000?</span>}
            </div>
          )}
          {roomsError && <p className="font-body text-body-sm text-light-error">{roomsError}</p>}
        </div>

        {/* Guest details form — shown when available */}
        {availStatus === "ok" && !booking && (
          <form
            onSubmit={handleBook}
            className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md max-w-xl"
          >
            <h2 className="font-headline text-headline-sm">Complete Your Booking Hold</h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Full Name</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Phone / WhatsApp</span>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded border border-light-outline-variant px-3 py-2 text-body-md"
              />
            </label>
            {bookingError && <p className="text-body-sm text-light-error">{bookingError}</p>}
            <button
              type="submit"
              className="px-6 py-3 rounded bg-stark-black text-stark-white font-label text-label-lg hover:bg-light-primary-container"
            >
              Hold Dates for 30 Minutes
            </button>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Total is calculated by the server from the current rate. Dates are held for 30 minutes while you pay.
            </p>
          </form>
        )}

        {/* Confirmation */}
        {booking && (
          <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant max-w-xl flex flex-col gap-2">
            <h2 className="font-headline text-headline-sm">Booking Hold Created</h2>
            <p className="font-body text-body-md">Reference: <strong className="font-mono">{booking.reference}</strong></p>
            <p className="font-body text-body-md">Total: <strong>${(booking.total_cents / 100).toFixed(2)}</strong></p>
            <p className="font-body text-body-md">Hold expires at: <strong>{new Date(booking.expires_at).toLocaleString()}</strong></p>
            <div className="flex flex-wrap gap-3 mt-2">
              <a
                href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/bookings/${booking.reference}/documents/hold?token=${booking.guest_token}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-5 py-2.5 rounded bg-stark-black text-stark-white font-label text-label-sm"
              >
                Download Booking Hold (PDF)
              </a>
              <a
                href={`/booking-status?reference=${booking.reference}&token=${booking.guest_token}`}
                className="inline-block px-5 py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-sm"
              >
                Check Booking Status
              </a>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Payment step (Paynow) is coming next. Keep your reference safe.
            </p>
          </div>
        )}

        {/* Room cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {staticRooms.map((r) => (
            <article key={r.id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <img src={r.image} alt={r.name} className="w-full aspect-[4/3] object-cover" />
              <div className="p-gutter-lg flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-headline text-headline-sm">{r.name}</h3>
                  <span className="font-title text-title-md">${r.price}/night</span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">{r.blurb}</p>
              </div>
              <div className="px-gutter-lg pb-gutter-lg">
                <button
                  onClick={() => {
                    updateQuery({ room: r.id })
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="w-full py-2.5 rounded bg-stark-black text-stark-white font-label text-label-sm hover:bg-light-primary-container"
                >
                  Select This Room
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
