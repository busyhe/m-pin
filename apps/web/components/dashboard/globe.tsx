'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import type { Trip } from '@/types/trip'

interface GlobeProps {
  trips: Trip[]
  onTripClick?: (trip: Trip) => void
}

export function Globe({ trips, onTripClick }: GlobeProps) {
  const globeRef = useRef<unknown>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const [GlobeComponent, setGlobeComponent] = useState<React.ComponentType<Record<string, unknown>> | null>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    import('react-globe.gl').then((mod) => {
      setGlobeComponent(() => mod.default)
    })
  }, [])

  useEffect(() => {
    if (!containerRef.current) return
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      }
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!globeRef.current) return
    const globe = globeRef.current as Record<string, unknown>
    const controls = globe.controls as (() => Record<string, unknown>) | undefined
    if (controls) {
      const ctrl = controls()
      ctrl.autoRotate = true
      ctrl.autoRotateSpeed = 0.3
      ctrl.enableZoom = false
    }
  }, [GlobeComponent])

  const isDark = resolvedTheme === 'dark'

  const pointsData = trips
    .filter((t) => t.location.latitude && t.location.longitude)
    .map((t) => ({
      lat: t.location.latitude,
      lng: t.location.longitude,
      label: t.name,
      color:
        t.status === 'visited'
          ? isDark
            ? 'rgba(139, 92, 246, 0.9)'
            : 'rgba(109, 40, 217, 0.9)'
          : isDark
            ? 'rgba(251, 191, 36, 0.7)'
            : 'rgba(217, 119, 6, 0.7)',
      altitude: 0.005,
      radius: 0.35,
      trip: t,
    }))

  if (!GlobeComponent) {
    return (
      <div
        ref={containerRef}
        className="w-full h-[420px] flex items-center justify-center rounded-xl border border-border/50 bg-card/50"
      >
        <div className="text-sm text-muted-foreground animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[420px] relative overflow-hidden rounded-xl border border-border/50 bg-card/30"
    >
      <GlobeComponent
        ref={globeRef}
        width={dimensions.width || 800}
        height={dimensions.height || 420}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl={
          isDark
            ? '//unpkg.com/three-globe/example/img/earth-night.jpg'
            : '//unpkg.com/three-globe/example/img/earth-day.jpg'
        }
        atmosphereColor={isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(109, 40, 217, 0.1)'}
        atmosphereAltitude={0.15}
        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor="color"
        pointAltitude="altitude"
        pointRadius="radius"
        pointLabel="label"
        onPointClick={(point: Record<string, unknown>) => {
          const trip = (point as { trip: Trip }).trip
          if (onTripClick && trip) onTripClick(trip)
        }}
      />
    </div>
  )
}
