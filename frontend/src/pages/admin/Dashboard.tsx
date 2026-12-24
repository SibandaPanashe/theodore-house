import { useEffect, useState } from "react"
import { staffLogin, staffLogout, listAdminBookings, updateBookingStatus, blockDates, recordManualPayment } from "../../lib/api"

type BookingRow = {
  reference: string
  room_id: number
  guest_name: string
  email: string
  phone: string
  check_in: string
  check_out: string
  guests: number
  total_cents: number
  status: string
  expires_at: string | null
}

export default function Dashboard() {
  const [authed, setAuthed] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bookings, setBookings] = useState<BookingRow[]>([])
  const [error, setError] = useState<string | null>(null)
  const [blockForm, setBlockForm] = useState({ room_id: 1, start_date: "", end_date: "", reason: "" })

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await staffLogin(email, password)
      setAuthed(true)
    } catch (err: any) {
      setError(err.message)
    }
  }

  async function refreshBookings() {
    try {
      const rows = await listAdminBookings()
      setBookings(rows)
    } catch {
      setAuthed(false)
    }
  }

  useEffect(() => { if (authed) refreshBookings() }, [authed])

  async function handleBlockDates(e: React.FormEvent) {
    e.preventDefault()
    try {
      await blockDates({
        room_id: blockForm.room_id,
        start_date: blockForm.start_date,
        end_date: blockForm.end_date,
        reason: blockForm.reason || undefined,
      })
      alert("Dates blocked.")
      setBlockForm({ ...blockForm, start_date: "", end_date: "", reason: "" })
    } catch (err: any) {
      alert(err.message)
    }
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-stark-black text-stark-white flex items-center justify-center p-gutter-md">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-charcoal-deep border border-stark-white/15 rounded-md p-gutter-lg flex flex-col gap-3">
          <h1 className="font-headline text-headline-sm">Staff Portal</h1>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-dark-secondary">Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-dark-secondary">Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
          </label>
          {error && <p className="text-body-sm text-light-error">{error}</p>}
          <button type="submit" className="px-5 py-2.5 rounded bg-stark-white text-stark-black font-label">Sign In</button>
          <p className="text-body-sm text-dark-secondary">Default: admin@theodorehouse.co.zw / changeme123</p>
        </form>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-stark-black text-stark-white p-gutter-lg">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between">
          <h1 className="font-headline text-headline-md">Staff Dashboard</h1>
          <button onClick={() => { staffLogout(); setAuthed(false) }} className="px-4 py-2 rounded border border-stark-white/30 text-stark-white font-label text-label-sm">
            Logout
          </button>
        </header>

        <section className="bg-charcoal-deep border border-stark-white/15 rounded-md p-gutter-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-title text-title-lg">Bookings</h2>
            <button onClick={refreshBookings} className="text-label-sm font-label text-dark-secondary hover:text-stark-white">Refresh</button>
          </div>
          {bookings.length === 0 ? (
            <p className="font-body text-body-sm text-dark-secondary">No bookings yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-body-sm">
                <thead>
                  <tr className="text-left text-dark-secondary border-b border-stark-white/15">
                    <th className="py-2 pr-4">Reference</th>
                    <th className="py-2 pr-4">Guest</th>
                    <th className="py-2 pr-4">Room</th>
                    <th className="py-2 pr-4">Dates</th>
                    <th className="py-2 pr-4">Total</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.reference} className="border-b border-stark-white/10">
                      <td className="py-2 pr-4 font-mono">{b.reference}</td>
                      <td className="py-2 pr-4">{b.guest_name}<br/><span className="text-dark-secondary">{b.email}</span></td>
                      <td className="py-2 pr-4">{b.room_id}</td>
                      <td className="py-2 pr-4">{b.check_in} → {b.check_out}</td>
                      <td className="py-2 pr-4">${(b.total_cents / 100).toFixed(2)}</td>
                      <td className="py-2 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-label-sm font-label ${
                          b.status === "confirmed" ? "bg-success/20 text-success" :
                          b.status === "pending" ? "bg-warning/20 text-warning" :
                          "bg-stark-white/10 text-dark-secondary"
                        }`}>{b.status}</span>
                      </td>
                      <td className="py-2 pr-4">
                        <select value={b.status} onChange={(e) => updateBookingStatus(b.reference, e.target.value).then(refreshBookings)}
                          className="bg-stark-white/10 border border-stark-white/25 rounded px-2 py-1 text-stark-white text-label-sm mb-1">
                          <option value="pending">pending</option>
                          <option value="confirmed">confirmed</option>
                          <option value="cancelled">cancelled</option>
                          <option value="expired">expired</option>
                        </select>
                        <div className="flex flex-col gap-1 mt-1">
                          <a href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/admin/bookings/${b.reference}/documents/confirmation`}
                             target="_blank" rel="noreferrer"
                             className="underline text-label-sm text-dark-secondary hover:text-stark-white">
                            Confirmation PDF
                          </a>
                          <a href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/admin/bookings/${b.reference}/documents/cancellation`}
                             target="_blank" rel="noreferrer"
                             className="underline text-label-sm text-dark-secondary hover:text-stark-white">
                            Cancellation PDF
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        
        <section className="bg-charcoal-deep border border-stark-white/15 rounded-md p-gutter-lg">
          <h2 className="font-title text-title-lg mb-4">Record Manual Payment</h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              const form = new FormData(e.currentTarget)
              const ref = String(form.get("ref") || "").trim()
              const amount = Number(form.get("amount") || 0)
              const method = String(form.get("method") || "cash")
              const payRef = String(form.get("payRef") || "")
              const note = String(form.get("note") || "")
              try {
                const res = await recordManualPayment(ref, {
                  amount_cents: Math.round(amount * 100),
                  method,
                  reference: payRef || undefined,
                  note: note || undefined,
                })
                alert(`Payment recorded. Receipt ID ${res.payment_id}`)
                window.open(`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1/admin/bookings/${ref}/documents/receipt/${res.payment_id}`, "_blank")
                refreshBookings()
              } catch (err: any) {
                alert(err.message)
              }
            }}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Booking Ref</span>
              <input name="ref" required className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Amount (USD)</span>
              <input name="amount" type="number" step="0.01" required className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Method</span>
              <select name="method" className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white">
                <option value="cash">Cash</option>
                <option value="ecocash">EcoCash</option>
                <option value="bank">Bank</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Payment Ref (optional)</span>
              <input name="payRef" className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <div className="md:col-span-2">
              <button type="submit" className="w-full px-4 py-2 rounded bg-stark-white text-stark-black font-label text-label-sm">
                Record Payment
              </button>
            </div>
          </form>
        </section>

<section className="bg-charcoal-deep border border-stark-white/15 rounded-md p-gutter-lg">
          <h2 className="font-title text-title-lg mb-4">Block Dates (e.g. Airbnb / maintenance)</h2>
          <form onSubmit={handleBlockDates} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Room</span>
              <select value={blockForm.room_id} onChange={(e) => setBlockForm({ ...blockForm, room_id: Number(e.target.value) })}
                className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white">
                <option value={1}>Main House</option>
                <option value={2}>2-Bed Cottage</option>
                <option value={3}>1-Bed Cottage</option>
              </select>
            </label>
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Start Date</span>
              <input type="date" value={blockForm.start_date} onChange={(e) => setBlockForm({ ...blockForm, start_date: e.target.value })} required
                className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <label className="md:col-span-3 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">End Date</span>
              <input type="date" value={blockForm.end_date} onChange={(e) => setBlockForm({ ...blockForm, end_date: e.target.value })} required
                className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-secondary">Reason</span>
              <input value={blockForm.reason} onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })}
                className="rounded bg-stark-white/10 border border-stark-white/25 px-3 py-2 text-stark-white" />
            </label>
            <div className="md:col-span-2">
              <button type="submit" className="w-full px-4 py-2 rounded bg-stark-white text-stark-black font-label text-label-sm">Block Dates</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}
