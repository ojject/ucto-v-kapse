import type { CityEvent, EventCategory } from '../types'

/** Build demo event times relative to "now" so notifications can fire in-session. */
function hoursFromNow(hours: number, durationHours = 2): { startsAt: string; endsAt: string } {
  const start = new Date(Date.now() + hours * 60 * 60 * 1000)
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000)
  return { startsAt: start.toISOString(), endsAt: end.toISOString() }
}

const times = {
  soon: hoursFromNow(0.05, 2), // ~3 minutes — good for notification demo
  evening: hoursFromNow(4, 3),
  tonight: hoursFromNow(7, 4),
  tomorrow: hoursFromNow(22, 2),
  weekend: hoursFromNow(48, 5),
  sunday: hoursFromNow(70, 3),
}

export const CATEGORY_META: Record<
  EventCategory,
  { label: string; color: string; emoji: string }
> = {
  music: { label: 'Music', color: '#0d5c52', emoji: '♪' },
  food: { label: 'Food', color: '#c45c26', emoji: '◈' },
  art: { label: 'Art', color: '#3d5a80', emoji: '◇' },
  nightlife: { label: 'Nightlife', color: '#6b3fa0', emoji: '✦' },
  outdoors: { label: 'Outdoors', color: '#2d6a4f', emoji: '▲' },
  markets: { label: 'Markets', color: '#b08968', emoji: '▣' },
  sports: { label: 'Sports', color: '#1d3557', emoji: '●' },
  theater: { label: 'Theater', color: '#9b2226', emoji: '◆' },
}

export const ALL_CATEGORIES = Object.keys(CATEGORY_META) as EventCategory[]

export const CITY = {
  name: 'Prague',
  center: { lat: 50.0755, lng: 14.4378 } as const,
  zoom: 13,
}

export const EVENTS: CityEvent[] = [
  {
    id: 'evt-jazz-river',
    title: 'Sunset Jazz on the Vltava',
    description:
      'An open-air jazz trio on a riverside pontoon. Bring a blanket, stay for the golden hour set.',
    category: 'music',
    venue: 'Náplavka',
    address: 'Rašínovo nábřeží, Prague 2',
    lat: 50.0698,
    lng: 14.4142,
    ...times.soon,
    price: 'Free',
    imageGradient: 'linear-gradient(135deg, #0d5c52 0%, #1a8a7a 50%, #f4a261 100%)',
  },
  {
    id: 'evt-farmers',
    title: 'Saturday Farmers Market',
    description:
      'Seasonal produce, sourdough, and smoked cheeses from Bohemian farms. Peak crowd mid-morning.',
    category: 'markets',
    venue: 'Jiřího z Poděbrad',
    address: 'Náměstí Jiřího z Poděbrad, Prague 3',
    lat: 50.0784,
    lng: 14.4512,
    ...times.weekend,
    price: 'Free entry',
    imageGradient: 'linear-gradient(135deg, #b08968 0%, #ddb892 55%, #6b8f71 100%)',
  },
  {
    id: 'evt-gallery-night',
    title: 'DOX After Dark',
    description:
      'Extended gallery hours with curator walks through the new Czech photography wing.',
    category: 'art',
    venue: 'DOX Centre',
    address: 'Poupětova 1, Prague 7',
    lat: 50.1056,
    lng: 14.4489,
    ...times.evening,
    price: '220 Kč',
    imageGradient: 'linear-gradient(135deg, #3d5a80 0%, #98c1d9 60%, #ee6c4d 100%)',
  },
  {
    id: 'evt-rooftop',
    title: 'Roof Garden Listening Party',
    description:
      'Vinyl-only sunset session above Letná. Limited capacity — arrive early for the west view.',
    category: 'nightlife',
    venue: 'Letná Park Pavilion',
    address: 'Letenské sady, Prague 7',
    lat: 50.0965,
    lng: 14.4168,
    ...times.tonight,
    price: '180 Kč',
    imageGradient: 'linear-gradient(135deg, #6b3fa0 0%, #2b2d42 50%, #ef476f 100%)',
  },
  {
    id: 'evt-food-hall',
    title: 'Street Food Night',
    description:
      'Twelve stalls, one courtyard. Vietnamese banh mi, Czech fried cheese, and natural wine.',
    category: 'food',
    venue: 'Manifesto Market',
    address: 'Náměstí Curieových, Prague 1',
    lat: 50.0932,
    lng: 14.4231,
    ...times.evening,
    price: 'Pay as you go',
    imageGradient: 'linear-gradient(135deg, #c45c26 0%, #e9c46a 45%, #264653 100%)',
  },
  {
    id: 'evt-run-club',
    title: 'City Run Club — Petřín Loop',
    description:
      'Easy 8 km social run finishing with coffee at the hill café. All paces welcome.',
    category: 'sports',
    venue: 'Petřín Hill',
    address: 'Petřínské sady, Prague 1',
    lat: 50.0836,
    lng: 14.3955,
    ...times.tomorrow,
    price: 'Free',
    imageGradient: 'linear-gradient(135deg, #1d3557 0%, #457b9d 50%, #a8dadc 100%)',
  },
  {
    id: 'evt-puppet',
    title: 'Black Light Theater Preview',
    description:
      'A 40-minute preview of a new black-light piece before the weekend premiere.',
    category: 'theater',
    venue: 'National Marionette Theatre',
    address: 'Žatecká 1, Prague 1',
    lat: 50.0875,
    lng: 14.4194,
    ...times.tonight,
    price: '350 Kč',
    imageGradient: 'linear-gradient(135deg, #9b2226 0%, #bb3e03 40%, #370617 100%)',
  },
  {
    id: 'evt-kayak',
    title: 'Evening Kayak on the Canal',
    description:
      'Guided kayak through Čertovka at dusk. Wetsuits provided; bring dry clothes.',
    category: 'outdoors',
    venue: 'Kampa Island',
    address: 'Na Kampě, Prague 1',
    lat: 50.0852,
    lng: 14.4089,
    ...times.sunday,
    price: '490 Kč',
    imageGradient: 'linear-gradient(135deg, #2d6a4f 0%, #52b788 50%, #95d5b2 100%)',
  },
  {
    id: 'evt-vinyl',
    title: 'Indie Night at Ankali',
    description:
      'Local DJs spinning post-punk and leftfield electronic until late. Cloakroom recommended.',
    category: 'nightlife',
    venue: 'Ankali',
    address: 'Roháčova 19, Prague 3',
    lat: 50.0871,
    lng: 14.4652,
    ...times.weekend,
    price: '250 Kč',
    imageGradient: 'linear-gradient(135deg, #240046 0%, #5a189a 45%, #ff6d00 100%)',
  },
  {
    id: 'evt-brunch',
    title: 'Neighborhood Brunch Pop-up',
    description:
      'One-morning-only brunch with egg dishes, seasonal salads, and filter coffee.',
    category: 'food',
    venue: 'Café Savoy courtyard',
    address: 'Vítězná 5, Prague 5',
    lat: 50.0814,
    lng: 14.4062,
    ...times.tomorrow,
    price: 'from 280 Kč',
    imageGradient: 'linear-gradient(135deg, #bc6c25 0%, #dda15e 50%, #606c38 100%)',
  },
  {
    id: 'evt-sketch',
    title: 'Urban Sketch Walk',
    description:
      'Meet at the Powder Tower for a two-hour sketch crawl through Old Town. Materials shared.',
    category: 'art',
    venue: 'Powder Tower',
    address: 'náměstí Republiky, Prague 1',
    lat: 50.0874,
    lng: 14.4281,
    ...times.weekend,
    price: '150 Kč',
    imageGradient: 'linear-gradient(135deg, #415a77 0%, #778da9 55%, #e0e1dd 100%)',
  },
  {
    id: 'evt-football',
    title: 'Park Kickabout',
    description:
      'Casual 5-a-side on the Riegrovy sady pitch. Bring a bottle; teams reshuffle every game.',
    category: 'sports',
    venue: 'Riegrovy sady',
    address: 'Riegrovy sady, Prague 2',
    lat: 50.0792,
    lng: 14.4401,
    ...times.evening,
    price: 'Free',
    imageGradient: 'linear-gradient(135deg, #1b4332 0%, #40916c 50%, #74c69d 100%)',
  },
]

export function getEventById(id: string): CityEvent | undefined {
  return EVENTS.find((e) => e.id === id)
}

export function formatEventWhen(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const diffMs = d.getTime() - now.getTime()
  const diffMin = Math.round(diffMs / 60000)

  if (diffMin < 0) return 'Happening now'
  if (diffMin < 60) return `In ${diffMin} min`
  if (diffMin < 60 * 24) {
    return d.toLocaleString(undefined, {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  return d.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function scoreEventForTastes(event: CityEvent, tastes: EventCategory[]): number {
  if (tastes.length === 0) return 0
  return tastes.includes(event.category) ? 1 : 0
}
