const API = `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api/v1`

export type Room = {
  id: number
  slug: string
  name: string
  description: string
  nightly_cents: number
  max_guests: number
  beds: number
  baths: string
}

export async function getRooms(): Promise<Room[]> {
  const res = await fetch(`${API}/rooms`)
  if (!res.ok) throw new Error("Failed to load rooms")
  return res.json()
}

export async function getAvailability(slug: string, from: string, to: string) {
  const res = await fetch(`${API}/rooms/${slug}/availability?from_=${from}&to=${to}`)
  if (!res.ok) throw new Error("Failed to load availability")
  return res.json() as Promise<{ room: string; from: string; to: string; unavailable: { start: string; end: string; type: string }[] }>
}

export async function createBooking(payload: {
  room: string
  check_in: string
  check_out: string
  guests: number
  name: string
  email: string
  phone: string
}) {
  const res = await fetch(`${API}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || "Booking failed")
  return data as { reference: string; total_cents: number; expires_at: string; guest_token: string; status: string }
}

export async function getBooking(reference: string, token: string) {
  const res = await fetch(`${API}/bookings/${reference}?token=${token}`)
  if (!res.ok) throw new Error("Booking not found")
  return res.json()
}

// --- Staff ---
function getCsrf(): string { const m = document.cookie.match(/(?:^|; )th_csrf=([^;]+)/); return m ? decodeURIComponent(m[1]) : "" }

export async function staffLogin(email: string, password: string) {
  const res = await fetch(`${API}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error("Invalid credentials")
  return res.json()
}

export async function staffLogout() {
  await fetch(`${API}/admin/logout`, { method: "POST", credentials: "include" })
}

export async function listAdminBookings() {
  const res = await fetch(`${API}/admin/bookings`, { credentials: "include" })
  if (!res.ok) throw new Error("Unauthorized")
  return res.json()
}

export async function updateBookingStatus(reference: string, status: string) {
  const res = await fetch(`${API}/admin/bookings/${reference}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": getCsrf() },
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error("Update failed")
  return res.json()
}

export async function blockDates(payload: { room_id: number; start_date: string; end_date: string; reason?: string }) {
  const res = await fetch(`${API}/admin/blocked-dates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error("Failed to block dates")
  return res.json()
}

// --- Documents ---
export function guestDocumentUrl(reference: string, docType: "hold" | "confirmation" | "cancellation", token: string) {
  return `${API}/bookings/${reference}/documents/${docType}?token=${token}`
}

export function staffDocumentUrl(reference: string, docType: "hold" | "confirmation" | "cancellation") {
  return `${API}/admin/bookings/${reference}/documents/${docType}`
}

export function staffReceiptUrl(reference: string, paymentId: number) {
  return `${API}/admin/bookings/${reference}/documents/receipt/${paymentId}`
}

export async function recordManualPayment(
  reference: string,
  payload: { amount_cents: number; method: string; reference?: string; note?: string }
) {
  const csrf = getCsrf()
  const res = await fetch(`${API}/admin/bookings/${reference}/manual-payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
    credentials: "include",
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error("Failed to record payment")
  return res.json() as Promise<{ payment_id: number; receipt_path: string; receipt_checksum: string }>
}
