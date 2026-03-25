import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTripById } from '@/lib/notion'
import { SharePageClient } from './client'
import { siteConfig } from '@/config/site'

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ theme?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const trip = await getTripById(id)
  if (!trip) return { title: 'Not Found' }

  return {
    title: `${trip.name} - ${siteConfig.name}`,
    description: trip.description || `${trip.location.address} · ${trip.date}`,
    openGraph: {
      title: trip.name,
      description: trip.description || `${trip.location.address} · ${trip.date}`,
      images: [`${siteConfig.url}/api/og?id=${id}`],
    },
    twitter: {
      card: 'summary_large_image',
      title: trip.name,
      description: trip.description || `${trip.location.address} · ${trip.date}`,
      images: [`${siteConfig.url}/api/og?id=${id}`],
    },
  }
}

export default async function SharePage({ params, searchParams }: Props) {
  const { id } = await params
  const { theme } = await searchParams
  const trip = await getTripById(id)

  if (!trip) notFound()

  return <SharePageClient trip={trip} theme={theme} />
}
