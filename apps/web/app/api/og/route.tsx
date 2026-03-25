import { ImageResponse } from '@vercel/og'
import { NextRequest } from 'next/server'
import { getTripById, getTripStats } from '@/lib/notion'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const tripId = searchParams.get('id')

  try {
    if (tripId) {
      // Single trip OG image
      const trip = await getTripById(tripId)
      if (!trip) {
        return new Response('Trip not found', { status: 404 })
      }

      return new ImageResponse(
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
            color: 'white',
            fontFamily: 'sans-serif',
          }}
        >
          <div style={{ fontSize: 24, opacity: 0.7, marginBottom: 8, display: 'flex' }}>📍 {trip.location.address}</div>
          <div style={{ fontSize: 56, fontWeight: 'bold', marginBottom: 16, display: 'flex' }}>{trip.name}</div>
          <div style={{ fontSize: 20, opacity: 0.6, display: 'flex' }}>{trip.date} · M-Pin Travel</div>
        </div>,
        { width: 1200, height: 630 },
      )
    }

    // Global overview OG image
    const stats = await getTripStats()

    return new ImageResponse(
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 'bold', marginBottom: 24, display: 'flex' }}>🌍 M-Pin Travel</div>
        <div style={{ display: 'flex', gap: 48 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: 48, fontWeight: 'bold' }}>{stats.totalTrips}</div>
            <div style={{ fontSize: 18, opacity: 0.7 }}>Trips</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: 48, fontWeight: 'bold' }}>{stats.countriesVisited}</div>
            <div style={{ fontSize: 18, opacity: 0.7 }}>Countries</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: 48, fontWeight: 'bold' }}>{stats.citiesVisited}</div>
            <div style={{ fontSize: 18, opacity: 0.7 }}>Cities</div>
          </div>
        </div>
      </div>,
      { width: 1200, height: 630 },
    )
  } catch (error) {
    console.error('OG image generation failed:', error)
    return new Response('Failed to generate image', { status: 500 })
  }
}
