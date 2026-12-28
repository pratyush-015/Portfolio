// The portable HTML provides local object URLs. Normal builds use static files.
export function asset(path) {
  return globalThis.portfolioAsset?.(path) ?? path;
}
