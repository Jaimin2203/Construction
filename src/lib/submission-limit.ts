type Attempt = { count: number; expires: number };

export function createSubmissionLimiter(maximum: number) {
  const entries = new Map<string, Attempt>();
  const windowMs = 15 * 60_000;
  let cleanupAt = 0;

  return (request: Request) => {
    const now = Date.now();
    if (now >= cleanupAt) {
      for (const [key, entry] of entries) if (entry.expires <= now) entries.delete(key);
      cleanupAt = now + windowMs;
    }
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const entry = entries.get(ip);
    if (entry && entry.expires > now && entry.count >= maximum) return false;
    entries.set(ip, entry && entry.expires > now ? { ...entry, count: entry.count + 1 } : { count: 1, expires: now + windowMs });
    return true;
  };
}
