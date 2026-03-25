import { Metadata } from 'next'
import { getTrips, getTripStats } from '@/lib/notion'
import { siteConfig } from '@/config/site'
import { WrappedClient } from './client'
import type { Trip, TripStats } from '@/types/trip'

interface Props {
  params: Promise<{ year: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params
  return {
    title: `${year} Travel Wrapped - ${siteConfig.name}`,
    description: `My ${year} travel journey in review`,
    openGraph: {
      title: `${year} Travel Wrapped`,
      description: `My ${year} travel journey in review`,
      images: [`${siteConfig.url}/api/og`],
    },
  }
}

export default async function WrappedPage({ params }: Props) {
  const { year } = await params
  const yearNum = parseInt(year, 10)

  let trips: Trip[] = []
  let stats: TripStats = { totalTrips: 0, countriesVisited: 0, citiesVisited: 0, plannedTrips: 0 }

  try {
    const [tripsResult, statsResult] = await Promise.all([getTrips({ year: yearNum }), getTripStats()])
    trips = tripsResult.trips
    stats = statsResult
  } catch (error) {
    console.error('Failed to load wrapped data:', error)
  }

  return <WrappedClient year={yearNum} trips={trips} stats={stats} />
}
