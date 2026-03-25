import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Dashboard } from '@/components/dashboard/index'
import { getTrips, getTripStats } from '@/lib/notion'
import type { Trip, TripStats } from '@/types/trip'

export default async function Page() {
  let trips: Trip[] = []
  let stats: TripStats = { totalTrips: 0, countriesVisited: 0, citiesVisited: 0, plannedTrips: 0 }

  try {
    const [tripsResult, statsResult] = await Promise.all([getTrips(), getTripStats()])
    trips = tripsResult.trips
    stats = statsResult
  } catch (error) {
    console.error('Failed to load dashboard data:', error)
  }

  return (
    <div data-wrapper="" className="border-grid flex flex-1 flex-col min-h-svh">
      <SiteHeader />
      <main className="flex flex-1 flex-col container-wrapper">
        <div className="container py-6 space-y-8">
          <Dashboard trips={trips} stats={stats} />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
