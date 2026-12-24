import { IMG } from "./images"

export type Room = {
  id: string
  name: string
  price: number
  beds: number
  baths: string
  rating?: string
  badge?: string
  image: string
  blurb: string
}

export const rooms: Room[] = [
  {
    id: "main-house",
    name: "Main House (3 Bedroom)",
    price: 150,
    beds: 3,
    baths: "2.5 Baths",
    rating: "4.9",
    image: IMG.mainHouse,
    blurb: "Expansive primary residence for families or executive teams with full dining lounge.",
  },
  {
    id: "cottage-2bed",
    name: "2-Bedroom Cottage",
    price: 120,
    beds: 2,
    baths: "2 Baths",
    badge: "Best Value",
    image: IMG.cottage2,
    blurb: "Private courtyard cottage balancing quiet workspaces with a full working kitchen.",
  },
  {
    id: "cottage-1bed",
    name: "One Bedroomed Cottage",
    price: 100,
    beds: 1,
    baths: "1 Bath",
    rating: "4.8",
    image: IMG.cottage1,
    blurb: "Intimate garden retreat with crisp linen bedding, solar lighting, and kitchenette.",
  },
]

export const CONTACT = {
  phone: "+263773103055",
  phoneDisplay: "+263 773 103 055",
  whatsapp: "https://wa.me/263773103055",
  location: "Marlborough, Harare",
  tiktok: "https://tiktok.com/@theodorehouse",
  instagram: "https://instagram.com/theodorehouse",
}
