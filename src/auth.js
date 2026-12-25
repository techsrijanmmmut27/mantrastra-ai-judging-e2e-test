export function isTokenValid(token, nowSec) {
  // BUG: ignores token.exp
  return Boolean(token && token.sub);
}
