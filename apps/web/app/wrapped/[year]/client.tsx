'use client'

import { useMemo } from 'react'
import { Globe2, MapPin, Plane, Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Trip, TripStats } from '@/types/trip'

interface WrappedClientProps {
  year: number
  trips: Trip[]
  stats?: TripStats
}

function groupByMonth(trips: Trip[]) {
  const months = new Map<number, Trip[]>()
  for (const trip of trips) {
    if (!trip.date) continue
    const month = new Date(trip.date).getMonth()
    const group = months.get(month) ?? []
    group.push(trip)
    months.set(month, group)
  }
  return months
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function WrappedClient({ year, trips }: WrappedClientProps) {
  const visited = useMemo(() => trips.filter((t) => t.status === 'visited'), [trips])
  const grouped = useMemo(() => groupByMonth(visited), [visited])
  const countries = useMemo(() => new Set(visited.map((t) => t.country).filter(Boolean)), [visited])
  const cities = useMemo(() => new Set(visited.map((t) => t.location.address).filter(Boolean)), [visited])

  return (
    <div className="min-h-svh bg-background text-foreground">
      {/* Back */}
      <div className="border-b border-border/50">
        <div className="container mx-auto max-w-4xl px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3" />
            返回
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="container mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
          <Plane className="size-3" />
          Travel Wrapped
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-2 text-primary">{year}</h1>
        <p className="text-sm text-muted-foreground">Year in Review</p>
      </div>

      {/* Stats */}
      <div className="container mx-auto max-w-4xl px-6 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: visited.length, label: '旅途', icon: Plane },
            { value: countries.size, label: '国家', icon: Globe2 },
            { value: cities.size, label: '城市', icon: MapPin },
            { value: grouped.size, label: '月份', icon: Calendar },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-border/50 bg-card/50 p-4 text-center">
              <Icon className="size-4 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-semibold">{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly */}
      <div className="container mx-auto max-w-4xl px-6 pb-10">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">每月回顾</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {monthNames.map((name, idx) => {
            const monthTrips = grouped.get(idx) ?? []
            const isActive = monthTrips.length > 0
            return (
              <div
                key={name}
                className={`rounded-lg border p-3 text-center transition-colors ${
                  isActive ? 'border-primary/30 bg-primary/5' : 'border-border/30 bg-card/30 opacity-40'
                }`}
              >
                <div className="text-xs text-muted-foreground mb-1">{name}</div>
                {isActive ? (
                  <div className="text-lg font-semibold">{monthTrips.length}</div>
                ) : (
                  <div className="text-sm text-muted-foreground">—</div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Highlights */}
      {visited.length > 0 && (
        <div className="container mx-auto max-w-4xl px-6 pb-16">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">旅途亮点</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {visited.slice(0, 6).map((trip) => (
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
                  <h3 className="text-sm font-medium mb-1">{trip.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-2.5" />
                      {trip.location.address || trip.country}
                    </span>
                    <span>{trip.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">M-Pin Travel</div>
    </div>
  )
}
