import { useState } from "react"
import { useSearchParams, Link } from "react-router-dom"
import { getBooking } from "../lib/api"

export default function BookingStatus() {
  const [params] = useSearchParams()
  const [reference, setReference] = useState(params.get("reference") || "")
  const [token, setToken] = useState(params.get("token") || "")
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  async function lookup(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const res = await getBooking(reference, token)
      setData(res)
    } catch (err: any) {
      setError(err.message)
      setData(null)
    }
  }

  return (
    <main className="bg-light-surface pt-24 pb-section max-w-2xl mx-auto px-gutter-md">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg mb-4">Booking Status</h1>
      <form onSubmit={lookup} className="flex flex-col gap-3 mb-6">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm">Booking Reference</span>
          <input value={reference} onChange={e => setReference(e.target.value)} required className="rounded border px-3 py-2" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm">Guest Token</span>
          <input value={token} onChange={e => setToken(e.target.value)} required className="rounded border px-3 py-2 font-mono text-body-sm" />
        </label>
        <button type="submit" className="px-6 py-3 rounded bg-stark-black text-stark-white font-label">Check Status</button>
      </form>
      {error && <p className="text-light-error mb-3">{error}</p>}
      {data && (
        <div className="rounded border p-6 bg-light-surface-container-lowest">
          <p className="mb-1"><strong>Status:</strong> {data.status}</p>
          <p className="mb-1"><strong>Dates:</strong> {data.check_in} → {data.check_out}</p>
          <p className="mb-1"><strong>Guests:</strong> {data.guests}</p>
          <p className="mb-1"><strong>Total:</strong> ${(data.total_cents / 100).toFixed(2)}</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <a
              href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/bookings/${reference}/documents/hold?token=${token}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded bg-stark-black text-stark-white font-label text-label-sm"
            >
              Download Hold (PDF)
            </a>
            {data.status === "confirmed" && (
              <a
                href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/bookings/${reference}/documents/confirmation?token=${token}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded bg-stark-black text-stark-white font-label text-label-sm"
              >
                Download Confirmation (PDF)
              </a>
            )}
            {data.status === "cancelled" && (
              <a
                href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/bookings/${reference}/documents/cancellation?token=${token}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-sm"
              >
                Download Cancellation (PDF)
              </a>
            )}
          </div>
          <Link to="/rooms" className="inline-block mt-4 underline">Back to Rooms</Link>
        </div>
      )}
    </main>
  )
}
