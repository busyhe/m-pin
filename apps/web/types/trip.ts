export interface Location {
  address: string
  latitude: number
  longitude: number
  country?: string
}

export type TripStatus = 'visited' | 'planned'

export interface Trip {
  id: string
  name: string
  location: Location
  date: string
  endDate?: string
  description: string
  cover?: string
  tags: string[]
  status: TripStatus
  country: string
  createdAt: string
}

export interface TripStats {
  totalTrips: number
  countriesVisited: number
  citiesVisited: number
  plannedTrips: number
}
