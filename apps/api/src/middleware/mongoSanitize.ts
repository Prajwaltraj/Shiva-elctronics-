import { Request, Response, NextFunction } from 'express';

function sanitize(obj: unknown): unknown {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(sanitize);
  }

  const cleanObj: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    // Strip leading '$' or '.' to prevent NoSQL operator injection ($ne, $gt, $where)
    if (key.startsWith('$') || key.includes('.')) {
      continue;
    }
    cleanObj[key] = sanitize(value);
  }
  return cleanObj;
}

/**
 * NoSQL Injection Protection Middleware (Rule #4 in AGENTS.md)
 * Recursively strips keys starting with '$' or containing '.' from body, query, and params.
 */
export function mongoSanitize(req: Request, _res: Response, next: NextFunction): void {
  if (req.body) {
    req.body = sanitize(req.body);
  }
  if (req.query) {
    req.query = sanitize(req.query) as any;
  }
  if (req.params) {
    req.params = sanitize(req.params) as any;
  }
  next();
}
