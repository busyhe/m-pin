'use client'

import { useEffect, useRef, useState } from 'react'
import { Globe2, MapPin, Plane, Compass } from 'lucide-react'
import type { TripStats } from '@/types/trip'

interface StatsPanelProps {
  stats: TripStats
}

function AnimatedCounter({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span ref={ref}>{count}</span>
}

const statItems = [
  { key: 'totalTrips', label: '旅途', icon: Plane },
  { key: 'countriesVisited', label: '国家', icon: Globe2 },
  { key: 'citiesVisited', label: '城市', icon: MapPin },
  { key: 'plannedTrips', label: '计划', icon: Compass },
] as const

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {statItems.map(({ key, label, icon: Icon }) => (
        <div key={key} className="rounded-xl border border-border/50 bg-card/50 p-4 transition-colors hover:bg-card/80">
          <div className="flex items-center gap-2 mb-2">
            <Icon className="size-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
          </div>
          <div className="text-2xl font-semibold tracking-tight">
            <AnimatedCounter value={stats[key]} />
          </div>
        </div>
      ))}
    </div>
  )
}
