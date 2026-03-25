'use client'

import { useMemo } from 'react'
import { MapPin } from 'lucide-react'
import type { Trip } from '@/types/trip'

interface TimelineProps {
  trips: Trip[]
  onTripClick?: (trip: Trip) => void
}

function groupByMonth(trips: Trip[]) {
  const groups = new Map<string, Trip[]>()
  const sorted = [...trips].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  for (const trip of sorted) {
    if (!trip.date) continue
    const d = new Date(trip.date)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const group = groups.get(key) ?? []
    group.push(trip)
    groups.set(key, group)
  }
  return groups
}

function formatMonthLabel(key: string): string {
  const [year, month] = key.split('-')
  const names = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return `${year} · ${names[parseInt(month!, 10) - 1]}`
}

export function Timeline({ trips, onTripClick }: TimelineProps) {
  const grouped = useMemo(() => groupByMonth(trips), [trips])

  return (
    <div className="relative pl-6">
      {/* Line */}
      <div className="absolute left-2 top-2 bottom-2 w-px bg-border/50" />

      <div className="space-y-6">
        {Array.from(grouped.entries()).map(([month, monthTrips]) => (
          <div key={month}>
            {/* Month */}
            <div className="relative flex items-center gap-2 mb-3 -ml-6">
              <div className="relative z-10 w-4 h-4 rounded-full border-2 border-primary bg-background" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {formatMonthLabel(month)}
              </span>
            </div>

            {/* Items */}
            <div className="space-y-1">
              {monthTrips.map((trip) => (
                <button
                  key={trip.id}
                  onClick={() => onTripClick?.(trip)}
                  className="group w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="relative -ml-[1.85rem]">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        trip.status === 'visited' ? 'bg-primary/60' : 'bg-amber-500/60'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">{trip.name}</span>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="size-2.5" />
                        {trip.location.address || trip.country}
                      </span>
                      <span>{trip.date}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
