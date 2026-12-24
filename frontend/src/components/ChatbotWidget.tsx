import { useEffect, useRef, useState, type FormEvent } from "react"
import { rooms, CONTACT } from "../data/rooms"

type Msg = { from: "bot" | "guest"; text: string }

const quick = ["Rooms and prices", "Amenities", "Location", "How do I book?"]

function reply(q: string): string {
  const t = q.toLowerCase()
  if (/check.?in|check.?out|avail|pet|smok|breakfast|cancel|deposit|pay/.test(t))
    return "Please confirm that with our team on WhatsApp using the button below."
  if (/price|rate|cost|room|cottage|house|much|bed/.test(t))
    return rooms.map((r) => `${r.name}: $${r.price} per night, ${r.beds} bed(s)`).join("\n")
  if (/amenit|wifi|wi-fi|solar|power|water|park|kitchen/.test(t))
    return "We offer Wi-Fi, geyser hot water, free gated parking, solar backup and a working kitchen."
  if (/where|location|address|direction/.test(t))
    return `We are in ${CONTACT.location}. Message us on WhatsApp for directions.`
  if (/book|reserv|contact|phone|call/.test(t))
    return `Send your dates and preferred room on WhatsApp, or call ${CONTACT.phoneDisplay}.`
  if (/^(hi|hello|hey)\b/.test(t)) return "Hello! Ask me about rooms, prices, amenities or booking."
  return "I can help with rooms, prices, amenities, location and booking. For anything else, use WhatsApp below."
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Welcome to Theodore House. How can I help?" },
  ])
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener("open-concierge", show)
    return () => window.removeEventListener("open-concierge", show)
  }, [])
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }) }, [msgs, open])

  const ask = (q: string) => {
    if (!q.trim()) return
    setMsgs((m) => [...m, { from: "guest", text: q }, { from: "bot", text: reply(q) }])
    setText("")
  }
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text) }

  if (!open)
    return (
      <button onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-charcoal-deep text-stark-white border border-stark-white/30 shadow-lg">
        <span className="material-symbols-outlined text-title-lg">smart_toy</span>
        <span className="font-label text-label-lg">Ask Concierge</span>
      </button>
    )

  return (
    <div role="dialog" aria-label="Theodore House Concierge"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col max-h-[70vh] rounded-lg overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-xl">
      <div className="flex items-center justify-between bg-stark-black text-stark-white px-4 py-3">
        <span className="font-title text-title-md">Concierge</span>
        <button onClick={() => setOpen(false)} aria-label="Close chat" className="material-symbols-outlined">close</button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2" aria-live="polite">
        {msgs.map((m, i) => (
          <p key={i} className={`max-w-[85%] whitespace-pre-line rounded-md px-3 py-2 font-body text-body-md ${
            m.from === "guest" ? "self-end bg-stark-black text-stark-white" : "self-start bg-light-surface-container text-light-on-surface"}`}>
            {m.text}
          </p>
        ))}
        <div ref={end} />
      </div>
      <div className="px-4 pb-2 flex flex-wrap gap-2">
        {quick.map((q) => (
          <button key={q} onClick={() => ask(q)}
            className="px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-on-surface">
            {q}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="px-4 py-2 flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" placeholder="Type a question"
          className="flex-1 min-w-0 rounded border border-light-outline-variant px-3 py-2 text-body-md text-light-on-surface" />
        <button type="submit" className="px-4 rounded bg-stark-black text-stark-white font-label text-label-lg">Send</button>
      </form>
      <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"
        className="px-4 py-3 text-center font-label text-label-lg border-t border-light-outline-variant text-light-on-surface">
        Chat with us on WhatsApp
      </a>
    </div>
  )
}
