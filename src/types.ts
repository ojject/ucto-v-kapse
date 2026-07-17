export type EventCategory =
  | 'music'
  | 'food'
  | 'art'
  | 'nightlife'
  | 'outdoors'
  | 'markets'
  | 'sports'
  | 'theater'

export interface CityEvent {
  id: string
  title: string
  description: string
  category: EventCategory
  venue: string
  address: string
  lat: number
  lng: number
  startsAt: string
  endsAt: string
  price: string
  imageGradient: string
}

export interface UserProfile {
  displayName: string
  tastes: EventCategory[]
  notificationsEnabled: boolean
  remindMinutesBefore: number
  onboardingComplete: boolean
}

export type AppView = 'map' | 'saved' | 'profile'
