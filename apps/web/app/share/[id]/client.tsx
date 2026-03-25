'use client'

import Link from 'next/link'
import { ShareCard } from '@/components/share/share-card'
import { ShareButton } from '@/components/share/share-button'
import { shareThemes, type ShareTheme } from '@/components/share/share-themes'
import type { Trip } from '@/types/trip'

interface SharePageClientProps {
  trip: Trip
  theme?: string
}

export function SharePageClient({ trip, theme: themeName }: SharePageClientProps) {
  const validTheme = (themeName && themeName in shareThemes ? themeName : 'minimal') as ShareTheme
  const theme = shareThemes[validTheme]

  return (
    <div className={`min-h-svh flex flex-col items-center justify-center p-6 ${theme.background}`}>
      <div className="w-full max-w-md">
        {/* Share action */}
        <div className="flex justify-end mb-4">
          <ShareButton tripId={trip.id} />
        </div>

        {/* Card */}
        <ShareCard trip={trip} theme={theme} />

        {/* Back link */}
        <div className="text-center mt-6">
          <Link href="/" className={`text-sm hover:underline ${theme.accentColor}`}>
            ← 返回首页
          </Link>
        </div>
      </div>
    </div>
  )
}
