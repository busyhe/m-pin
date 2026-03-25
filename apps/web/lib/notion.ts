import { Client } from '@notionhq/client'
import type { PageObjectResponse, QueryDatabaseParameters } from '@notionhq/client/build/src/api-endpoints'
import type { Trip, TripStats, TripStatus } from '@/types/trip'

// Singleton Notion client
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

const DATABASE_ID = process.env.NOTION_DATABASE_ID!

// Helper to extract rich text value
function getRichText(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key]
  if (prop?.type === 'rich_text') {
    return prop.rich_text.map((t) => t.plain_text).join('')
  }
  return ''
}

// Helper to extract number value
function getNumber(page: PageObjectResponse, key: string): number {
  const prop = page.properties[key]
  if (prop?.type === 'number' && prop.number !== null) {
    return prop.number
  }
  return 0
}

// Helper to extract title value
function getTitle(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key]
  if (prop?.type === 'title') {
    return prop.title.map((t) => t.plain_text).join('')
  }
  return ''
}

// Helper to extract select value
function getSelect(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key]
  if (prop?.type === 'select' && prop.select) {
    return prop.select.name
  }
  return ''
}

// Helper to extract multi-select values
function getMultiSelect(page: PageObjectResponse, key: string): string[] {
  const prop = page.properties[key]
  if (prop?.type === 'multi_select') {
    return prop.multi_select.map((s) => s.name)
  }
  return []
}

// Helper to extract date value
function getDate(page: PageObjectResponse, key: string) {
  const prop = page.properties[key]
  if (prop?.type === 'date' && prop.date) {
    return { start: prop.date.start, end: prop.date.end }
  }
  return null
}

// Helper to extract file URL
function getFileUrl(page: PageObjectResponse, key: string): string | undefined {
  const prop = page.properties[key]
  if (prop?.type === 'files' && prop.files.length > 0) {
    const file = prop.files[0]!
    if (file.type === 'file') return file.file.url
    if (file.type === 'external') return file.external.url
  }
  return undefined
}

// Convert Notion page to Trip type
function pageToTrip(page: PageObjectResponse): Trip {
  const date = getDate(page, 'Date')
  const status = getSelect(page, 'Status').toLowerCase() as TripStatus

  return {
    id: page.id,
    name: getTitle(page, 'Name'),
    location: {
      address: getRichText(page, 'Address'),
      latitude: getNumber(page, 'Latitude'),
      longitude: getNumber(page, 'Longitude'),
      country: getSelect(page, 'Country') || undefined,
    },
    date: date?.start ?? '',
    endDate: date?.end ?? undefined,
    description: getRichText(page, 'Description'),
    cover: getFileUrl(page, 'Cover'),
    tags: getMultiSelect(page, 'Tags'),
    status: status === 'planned' ? 'planned' : 'visited',
    country: getSelect(page, 'Country'),
    createdAt: page.created_time,
  }
}

// Fetch all trips with optional filters
export async function getTrips(options?: {
  status?: TripStatus
  tag?: string
  year?: number
  pageSize?: number
  startCursor?: string
}): Promise<{ trips: Trip[]; hasMore: boolean; nextCursor: string | null }> {
  const filter: QueryDatabaseParameters['filter'] = { and: [] }

  if (options?.status) {
    filter.and.push({
      property: 'Status',
      select: { equals: options.status === 'visited' ? '已去' : '计划中' },
    })
  }

  if (options?.tag) {
    filter.and.push({
      property: 'Tags',
      multi_select: { contains: options.tag },
    })
  }

  if (options?.year) {
    filter.and.push({
      property: 'Date',
      date: {
        on_or_after: `${options.year}-01-01`,
      },
    })
    filter.and.push({
      property: 'Date',
      date: {
        on_or_before: `${options.year}-12-31`,
      },
    })
  }

  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: filter.and.length > 0 ? filter : undefined,
    sorts: [{ property: 'Date', direction: 'descending' }],
    page_size: options?.pageSize ?? 100,
    start_cursor: options?.startCursor ?? undefined,
  })

  const trips = response.results.filter((page): page is PageObjectResponse => 'properties' in page).map(pageToTrip)

  return {
    trips,
    hasMore: response.has_more,
    nextCursor: response.next_cursor,
  }
}

// Fetch single trip by ID
export async function getTripById(id: string): Promise<Trip | null> {
  try {
    const page = await notion.pages.retrieve({ page_id: id })
    if (!('properties' in page)) return null
    return pageToTrip(page as PageObjectResponse)
  } catch {
    return null
  }
}

// Calculate trip statistics
export async function getTripStats(): Promise<TripStats> {
  const { trips } = await getTrips({ pageSize: 100 })

  const visited = trips.filter((t) => t.status === 'visited')
  const countries = new Set(visited.map((t) => t.country).filter(Boolean))
  const cities = new Set(visited.map((t) => t.location.address).filter(Boolean))

  return {
    totalTrips: visited.length,
    countriesVisited: countries.size,
    citiesVisited: cities.size,
    plannedTrips: trips.filter((t) => t.status === 'planned').length,
  }
}
