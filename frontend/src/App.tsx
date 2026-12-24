import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ChatbotWidget from "./components/ChatbotWidget"
import Home from "./pages/Home"
import Rooms from "./pages/Rooms"
import Gallery from "./pages/Gallery"
import Amenities from "./pages/Amenities"
import Contact from "./pages/Contact"
import BookingStatus from "./pages/BookingStatus"
import Dashboard from "./pages/admin/Dashboard"

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking-status" element={<BookingStatus />} />
            <Route path="/admin" element={<Dashboard />} />
          </Routes>
        </div>
        <Footer />
        <ChatbotWidget />
      </div>
    </BrowserRouter>
  )
}
