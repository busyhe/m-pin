import { NextRequest, NextResponse } from 'next/server'
import { getTrips } from '@/lib/notion'
import type { TripStatus } from '@/types/trip'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const status = searchParams.get('status') as TripStatus | null
    const tag = searchParams.get('tag')
    const year = searchParams.get('year')
    const cursor = searchParams.get('cursor')

    const result = await getTrips({
      status: status ?? undefined,
      tag: tag ?? undefined,
      year: year ? parseInt(year, 10) : undefined,
      startCursor: cursor ?? undefined,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('Failed to fetch trips:', error)
    return NextResponse.json({ error: 'Failed to fetch trips' }, { status: 500 })
  }
}
