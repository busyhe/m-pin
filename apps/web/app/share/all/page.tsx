import { Metadata } from 'next'
import { getTrips, getTripStats } from '@/lib/notion'
import { siteConfig } from '@/config/site'
import { ShareAllClient } from './client'
import type { Trip, TripStats } from '@/types/trip'

export const metadata: Metadata = {
  title: `All Trips - ${siteConfig.name}`,
  description: 'Explore all travel destinations',
  openGraph: {
    title: `All Trips - ${siteConfig.name}`,
    description: 'Explore all travel destinations',
    images: [`${siteConfig.url}/api/og`],
  },
}

export default async function ShareAllPage() {
  let trips: Trip[] = []
  let stats: TripStats = { totalTrips: 0, countriesVisited: 0, citiesVisited: 0, plannedTrips: 0 }

  try {
    const [tripsResult, statsResult] = await Promise.all([getTrips(), getTripStats()])
    trips = tripsResult.trips
    stats = statsResult
  } catch (error) {
    console.error('Failed to load trips:', error)
  }

  return <ShareAllClient trips={trips} stats={stats} />
}
