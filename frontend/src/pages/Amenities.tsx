import { Link } from "react-router-dom"

const amenities = [
  { icon: "wifi", title: "High-Speed Wi-Fi", desc: "Reliable fibre internet throughout the property — ideal for remote work and streaming." },
  { icon: "water_drop", title: "Geyser Hot Water", desc: "Instant hot water in every bathroom, heated by modern electric geysers." },
  { icon: "local_parking", title: "Free Gated Parking", desc: "Secure on-site parking within the gated property — no extra cost." },
  { icon: "solar_power", title: "24/7 Solar Backup", desc: "Uninterrupted power through a full solar + inverter system — no load-shedding downtime." },
  { icon: "kitchen", title: "Working Kitchen", desc: "Fully equipped kitchen with stove, fridge, and cookware for self-catering stays." },
]

const extras = [
  { icon: "cleaning_services", title: "Housekeeping", desc: "Regular cleaning and linen changes available on request." },
  { icon: "local_taxi", title: "Airport Pickup", desc: "Private transfers from Harare International Airport — arranged in advance." },
  { icon: "restaurant", title: "Breakfast & Meals", desc: "Breakfast baskets and local catering delivered to your suite." },
]

export default function Amenities() {
  return (
    <main className="bg-light-surface">
      <section className="bg-stark-black text-stark-white py-14">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg mb-2">
            Services &amp; Amenities
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-dark-secondary max-w-2xl">
            Everything you need for a comfortable, uninterrupted stay in Marlborough, Harare.
          </p>
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <h2 className="font-headline text-headline-md mb-gutter-lg">Included With Every Stay</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
          {amenities.map((a) => (
            <div key={a.title} className="flex items-start gap-4 p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-stark-black">{a.icon}</span>
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface">{a.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <h2 className="font-headline text-headline-md mb-gutter-lg">Optional Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {extras.map((a) => (
            <div key={a.title} className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-stark-black">{a.icon}</span>
              <h3 className="font-title text-title-lg mt-3">{a.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-stark-black text-stark-white py-14">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-stark-white">Ready to stay with us?</h2>
            <p className="font-body text-body-md text-dark-secondary mt-1">Contact us on WhatsApp for availability and rates.</p>
          </div>
          <div className="flex gap-3">
            <a href="https://wa.me/263773103055" className="px-6 py-3 rounded bg-stark-white text-stark-black font-label text-label-lg">
              WhatsApp Us
            </a>
            <Link to="/contact" className="px-6 py-3 rounded border border-stark-white/40 text-stark-white font-label text-label-lg hover:bg-stark-white/10">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
