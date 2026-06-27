const ipBuckets = new Map<string, { count: number; resetAt: number }>()

const WINDOW_MS = 60_000
const MAX_REQUESTS = {
  chat: 20,
  contact: 5,
  appointments: 5,
}

export function checkRateLimit(
  ip: string,
  endpoint: "chat" | "contact" | "appointments"
): { allowed: boolean; remaining: number; resetIn: number } {
  const maxReqs = MAX_REQUESTS[endpoint] || 10
  const now = Date.now()
  const key = `${endpoint}:${ip}`

  let bucket = ipBuckets.get(key)

  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 0, resetAt: now + WINDOW_MS }
    ipBuckets.set(key, bucket)
  }

  bucket.count++
  const remaining = Math.max(0, maxReqs - bucket.count)
  const resetIn = bucket.resetAt - now

  return {
    allowed: bucket.count <= maxReqs,
    remaining,
    resetIn,
  }
}

setInterval(() => {
  const now = Date.now()
  for (const [key, bucket] of ipBuckets) {
    if (now > bucket.resetAt) {
      ipBuckets.delete(key)
    }
  }
}, 60_000)