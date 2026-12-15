// Limitador de ventana fija en memoria, por IP. Suficiente para una sola instancia
// (la demo pública); con varias réplicas habría que moverlo a Redis o al borde.
export function createRateLimiter({ windowMs = 60_000, max = 30, now = () => Date.now() } = {}) {
  const hits = new Map();

  return function rateLimit(req, res, next) {
    const t = now();
    const key = req.ip ?? 'unknown';
    let entry = hits.get(key);
    if (!entry || t >= entry.reset) {
      entry = { count: 0, reset: t + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;

    // Limpieza perezosa para que el mapa no crezca sin límite.
    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (t >= v.reset) hits.delete(k);
    }

    const remaining = Math.max(0, max - entry.count);
    res.set('RateLimit-Limit', String(max));
    res.set('RateLimit-Remaining', String(remaining));
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.reset - t) / 1000)));
      return res.status(429).json({ error: 'too_many_requests' });
    }
    next();
  };
}
