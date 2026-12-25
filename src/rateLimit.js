export function checkRateLimit(count, limit) {
  if (count >= limit) return { allowed: false, status: 429 };
  return { allowed: true, status: 200 };
}
