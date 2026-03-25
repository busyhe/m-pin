'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react'
import type { Trip } from '@/types/trip'
import { Timeline } from './timeline'

type ViewMode = 'grid' | 'timeline'

interface TripListProps {
  trips: Trip[]
  onTripClick?: (trip: Trip) => void
}

export function TripList({ trips, onTripClick }: TripListProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  return (
    <div>
      {/* View toggle */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">旅途足迹</h2>
        <div className="flex gap-0.5 rounded-lg bg-muted/50 p-0.5">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              viewMode === 'grid'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            卡片
          </button>
          <button
            onClick={() => setViewMode('timeline')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              viewMode === 'timeline'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            时间轴
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onClick={() => onTripClick?.(trip)} />
          ))}
        </div>
      ) : (
        <Timeline trips={trips} onTripClick={onTripClick} />
      )}

      {trips.length === 0 && <div className="text-center py-16 text-sm text-muted-foreground">暂无旅途记录</div>}
    </div>
  )
}

function TripCard({ trip, onClick }: { trip: Trip; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group text-left rounded-xl border border-border/50 bg-card/50 overflow-hidden transition-all hover:bg-card/80 hover:border-border"
    >
      {/* Cover */}
      <div className="relative h-36 bg-muted/30 overflow-hidden">
        {trip.cover ? (
          <Image
            src={trip.cover}
            alt={trip.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-2xl opacity-30">🌍</div>
        )}
        <div
          className={`absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[10px] font-medium backdrop-blur-sm ${
            trip.status === 'visited' ? 'bg-primary/20 text-primary' : 'bg-amber-500/20 text-amber-500'
          }`}
        >
          {trip.status === 'visited' ? '已去' : '计划中'}
        </div>
      </div>

      {/* Content */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-medium text-sm leading-snug group-hover:text-primary transition-colors">{trip.name}</h3>
          <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3" />
            {trip.location.address || trip.country}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="size-3" />
            {trip.date}
          </span>
        </div>
        {trip.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2.5">
            {trip.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 rounded bg-muted/50 text-[10px] text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}
