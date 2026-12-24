import { useState } from "react"
import { CONTACT } from "../data/rooms"

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <main className="bg-light-surface">
      <section className="bg-stark-black text-stark-white py-14">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">Contact Us</h1>
          <p className="font-body text-body-md md:text-body-lg text-dark-secondary mt-1">
            Send a booking enquiry, or reach us instantly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-gutter-xl">
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true) }}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-sm">Send a Booking Enquiry</h2>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Name</span>
            <input required type="text" className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Email</span>
            <input required type="email" className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Phone / WhatsApp</span>
            <input type="tel" className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Check-in</span>
              <input type="date" className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Check-out</span>
              <input type="date" className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
            </label>
          </div>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Room Interest</span>
            <select className="rounded border border-light-outline-variant px-3 py-2 text-body-md">
              <option>Main House (3-Bed) — $150</option>
              <option>2-Bed Cottage — $120</option>
              <option>1-Bed Cottage — $100</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Message</span>
            <textarea rows={4} className="rounded border border-light-outline-variant px-3 py-2 text-body-md" />
          </label>
          <button type="submit"
            className="px-6 py-3 rounded bg-stark-black text-stark-white font-label text-label-lg hover:bg-light-primary-container">
            {sent ? "Thank you — we'll be in touch!" : "Send Enquiry"}
          </button>
        </form>

        <div className="flex flex-col gap-gutter-lg">
          <a href={`tel:${CONTACT.phone}`}
            className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container transition-colors">
            <span className="material-symbols-outlined text-headline-md text-stark-black">call</span>
            <h3 className="font-title text-title-lg mt-2">Call or WhatsApp</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{CONTACT.phoneDisplay}</p>
          </a>

          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"
            className="p-gutter-lg rounded-md bg-stark-black text-stark-white hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-headline-md">chat</span>
            <h3 className="font-title text-title-lg mt-2">Chat on WhatsApp</h3>
            <p className="font-body text-body-md text-dark-secondary">Fastest response — usually within minutes.</p>
          </a>

          <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
            <span className="material-symbols-outlined text-headline-md text-stark-black">location_on</span>
            <h3 className="font-title text-title-lg mt-2">Location</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {CONTACT.location}, Zimbabwe
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
