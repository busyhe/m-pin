'use client'

import { MapPin, Calendar, Globe2 } from 'lucide-react'
import { ShareButton } from '@/components/share/share-button'
import { StatsPanel } from '@/components/dashboard/stats-panel'
import type { Trip, TripStats } from '@/types/trip'

interface ShareAllClientProps {
  trips: Trip[]
  stats: TripStats
}

export function ShareAllClient({ trips, stats }: ShareAllClientProps) {
  const visited = trips.filter((t) => t.status === 'visited')

  return (
    <div className="min-h-svh bg-background text-foreground">
      {/* Hero */}
      <div className="border-b border-border/50">
        <div className="container mx-auto max-w-5xl px-6 py-12">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Globe2 className="size-5 text-primary" />
                <h1 className="text-lg font-semibold">My Travels</h1>
              </div>
              <p className="text-sm text-muted-foreground">旅途轨迹总览</p>
            </div>
            <ShareButton shareAll />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto max-w-5xl px-6 py-6">
        <StatsPanel stats={stats} />
      </div>

      {/* Grid */}
      <div className="container mx-auto max-w-5xl px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visited.map((trip) => (
            <div
              key={trip.id}
              className="rounded-xl border border-border/50 bg-card/50 overflow-hidden hover:bg-card/80 transition-colors"
            >
              {trip.cover && (
                <div className="h-32 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={trip.cover} alt={trip.name} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-3.5">
                <h3 className="text-sm font-medium mb-1.5">{trip.name}</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-2.5" />
                    {trip.location.address || trip.country}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="size-2.5" />
                    {trip.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">M-Pin Travel</div>
    </div>
  )
}
