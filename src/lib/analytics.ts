export function parseUserAgent(userAgent: string) {
  const ua = userAgent.toLowerCase()
  
  // Extract browser and version
  let browser = 'Other'
  let version = ''
  
  if (ua.includes('edg/')) {
    browser = 'Edge'
    const match = ua.match(/edg\/(\d+)/)
    version = match ? match[1] : ''
  } else if (ua.includes('chrome/')) {
    browser = 'Chrome'
    const match = ua.match(/chrome\/(\d+)/)
    version = match ? match[1] : ''
  } else if (ua.includes('firefox/')) {
    browser = 'Firefox'
    const match = ua.match(/firefox\/(\d+)/)
    version = match ? match[1] : ''
  } else if (ua.includes('safari/') && !ua.includes('chrome')) {
    browser = 'Safari'
    const match = ua.match(/version\/(\d+)/)
    version = match ? match[1] : ''
  } else if (ua.includes('opr/') || ua.includes('opera/')) {
    browser = 'Opera'
    const match = ua.match(/(?:opr|opera)\/(\d+)/)
    version = match ? match[1] : ''
  }
  
  const browserWithVersion = version ? `${browser}/${version}` : browser
  
  // Detect device type
  let device = 'Desktop'
  if (ua.includes('mobile')) device = 'Mobile'
  else if (ua.includes('tablet') || ua.includes('ipad')) device = 'Tablet'
  
  // Detect OS
  let os = 'Other'
  if (ua.includes('windows nt 10')) os = 'Windows 10'
  else if (ua.includes('windows nt 11')) os = 'Windows 11'
  else if (ua.includes('windows')) os = 'Windows'
  else if (ua.includes('mac os x')) {
    const match = ua.match(/mac os x (\d+[._]\d+)/)
    os = match ? `macOS ${match[1].replace('_', '.')}` : 'macOS'
  } else if (ua.includes('linux') && !ua.includes('android')) os = 'Linux'
  else if (ua.includes('android')) {
    const match = ua.match(/android (\d+)/)
    os = match ? `Android ${match[1]}` : 'Android'
  } else if (ua.includes('iphone')) os = 'iOS'
  else if (ua.includes('ipad')) os = 'iPadOS'
  
  const deviceWithOS = `${device}/${os}`
  
  return { browser: browserWithVersion, device: deviceWithOS, os }
}

export async function getCountryFromIP(ip: string, headers?: Headers): Promise<string> {
  if (ip) {
    try {
      const response = await fetch(`https://ipapi.co/${ip}/country_code/`, {
        next: { revalidate: 3600 } // Cache for 1 hour
      })
      if (response.ok) {
        const country = await response.text()
        return country.trim() || 'Unknown'
      }
    } catch (error) {
      console.error('Failed to get country from IP:', error)
    }
  }
  return 'Unknown'
}

export function formatAnalyticsData(visits: any[]) {
  const deviceData = visits.reduce((acc, visit) => {
    const device = visit.device || 'Unknown'
    acc[device] = (acc[device] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const browserData = visits.reduce((acc, visit) => {
    const browser = visit.browser || 'Unknown'
    acc[browser] = (acc[browser] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const countryData = visits.reduce((acc, visit) => {
    const country = visit.country || 'Unknown'
    acc[country] = (acc[country] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return {
    devices: Object.entries(deviceData).map(([name, value]) => ({ name, value })),
    browsers: Object.entries(browserData).map(([name, value]) => ({ name, value })),
    countries: Object.entries(countryData).map(([name, value]) => ({ name, value })),
  }
}

export function filterVisitsByDateRange(visits: any[], range: '7d' | '30d' | 'all') {
  if (range === 'all') return visits

  const now = new Date()
  const daysAgo = range === '7d' ? 7 : 30
  const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)

  return visits.filter(visit => new Date(visit.timestamp) >= cutoffDate)
}

export function exportToCSV(data: any[], filename: string) {
  const headers = Object.keys(data[0] || {})
  const csv = [
    headers.join(','),
    ...data.map(row => headers.map(h => JSON.stringify(row[h] || '')).join(','))
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
