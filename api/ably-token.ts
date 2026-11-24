import Ably from 'ably';

/**
 * Vercel Serverless Function: GET /api/ably-token?clientId=...
 * Issues short-lived scoped TokenRequests so ABLY_API_KEY never reaches the browser.
 */
export default async function handler(req: { query?: Record<string, string | string[] | undefined>; url?: string }, res: {
  status: (code: number) => { json: (body: unknown) => void };
  setHeader: (name: string, value: string) => void;
}) {
  const apiKey = process.env.ABLY_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'ABLY_API_KEY is not configured' });
    return;
  }

  let clientId = 'guest';
  if (req.query?.clientId) {
    clientId = Array.isArray(req.query.clientId) ? req.query.clientId[0] : req.query.clientId;
  } else if (req.url) {
    const parsed = new URL(req.url, 'http://localhost');
    clientId = parsed.searchParams.get('clientId') || 'guest';
  }

  const rest = new Ably.Rest(apiKey);
  const tokenRequest = await rest.auth.createTokenRequest({
    clientId,
    capability: {
      'metro-marble:*': ['publish', 'subscribe', 'presence', 'history'],
    },
  });

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(tokenRequest);
}
