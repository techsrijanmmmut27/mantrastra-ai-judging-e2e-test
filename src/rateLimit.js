export function checkRateLimit(count, limit) {
  // BUG: always allows requests
  return { allowed: true, status: 200 };
}
