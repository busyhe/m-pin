import { MapPin, Calendar } from 'lucide-react'
import type { Trip } from '@/types/trip'
import type { ShareThemeConfig } from './share-themes'

interface ShareCardProps {
  trip: Trip
  theme: ShareThemeConfig
}

export function ShareCard({ trip, theme }: ShareCardProps) {
  return (
    <div
      className={`w-full max-w-md mx-auto rounded-2xl border overflow-hidden ${theme.background} ${theme.borderColor}`}
    >
      {/* Cover */}
      {trip.cover && (
        <div className="relative h-56 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={trip.cover} alt={trip.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/30" />
        </div>
      )}

      {/* Content */}
      <div className={`p-6 ${theme.cardBg}`}>
        <h2 className={`text-2xl font-bold mb-3 ${theme.textColor}`}>{trip.name}</h2>

        <div className="space-y-2 mb-4">
          <div className={`flex items-center gap-2 text-sm ${theme.accentColor}`}>
            <MapPin className="size-4" />
            <span>{trip.location.address || trip.country}</span>
          </div>
          <div className={`flex items-center gap-2 text-sm ${theme.accentColor}`}>
            <Calendar className="size-4" />
            <span>{trip.date}</span>
          </div>
        </div>

        {trip.description && (
          <p className={`text-sm leading-relaxed mb-4 ${theme.textColor} opacity-80`}>{trip.description}</p>
        )}

        {/* Tags */}
        {trip.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border ${theme.borderColor} ${theme.accentColor}`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className={`pt-4 border-t ${theme.borderColor}`}>
          <div className={`text-xs ${theme.accentColor}`}>Shared via M-Pin Travel ✈️</div>
        </div>
      </div>
    </div>
  )
}
