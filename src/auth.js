export function isTokenValid(token, nowSec) {
  if (!token || !token.sub || typeof token.exp !== 'number') return false;
  return token.exp > nowSec;
}
