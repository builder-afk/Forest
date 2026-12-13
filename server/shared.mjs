/** Helpers shared by the shop, account and order APIs. */
const MAX_JSON_BYTES = 64 * 1024;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function text(value, label, max, required = false) {
  const out = typeof value === 'string' ? value.trim() : '';
  if (required && !out) throw new ApiError(400, `${label} is required`);
  if (out.length > max) throw new ApiError(400, `${label} must be ${max} characters or fewer`);
  return out;
}

export async function readBody(req, maxBytes, tooBigMessage) {
  const chunks = [];
  let size = 0;
  let tooBig = false;
  // Keep draining an oversized body so the browser receives the error, not a reset connection.
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) {
      tooBig = true;
      chunks.length = 0;
      if (size > maxBytes * 4) req.destroy();
    } else {
      chunks.push(chunk);
    }
  }
  if (tooBig) throw new ApiError(413, tooBigMessage);
  return Buffer.concat(chunks);
}

export async function readJson(req) {
  const raw = await readBody(req, MAX_JSON_BYTES, 'Request is too large');
  let body;
  try {
    body = JSON.parse(raw.toString('utf8'));
  } catch {
    throw new ApiError(400, 'Invalid JSON');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'Invalid JSON');
  return body;
}

export function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers
  });
  res.end(JSON.stringify(data));
}

/**
 * Wraps an API's routes. The result handles the request and returns true, or returns
 * false if the path isn't one of its own. `route` gets the path parts after /api/<name>.
 */
export const apiHandler = (names, route) => async (req, res) => {
  const [api, name, ...parts] = req.url.split('?')[0].split('/').filter(Boolean);
  if (api !== 'api' || !names.includes(name)) return false;
  try {
    await route(req, res, parts, name);
  } catch (err) {
    if (!(err instanceof ApiError)) console.error(`[/api/${name}]`, err);
    if (res.headersSent || res.destroyed) res.destroy();
    else if (err instanceof ApiError) sendJson(res, err.status, { error: err.message });
    else sendJson(res, 500, { error: 'Something went wrong on the server' });
  }
  return true;
};

/** Other websites can't send JSON on a customer's behalf, so every change must be JSON. */
export async function readChange(req) {
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
    throw new ApiError(415, 'Send this request as JSON');
  }
  return readJson(req);
}
