'use client'

import { Globe } from '@/components/dashboard/globe'
import { TripList } from '@/components/dashboard/trip-list'
import { StatsPanel } from '@/components/dashboard/stats-panel'
import type { Trip, TripStats } from '@/types/trip'

interface DashboardProps {
  trips: Trip[]
  stats: TripStats
}

export function Dashboard({ trips, stats }: DashboardProps) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <StatsPanel stats={stats} />

      {/* Globe */}
      <section>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">旅途地图</h2>
        <Globe trips={trips} />
      </section>

      {/* Trips */}
      <section>
        <TripList trips={trips} />
      </section>
    </div>
  )
}
