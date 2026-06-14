/* =========================================================
   Vercel Serverless Function  ·  /api/ai
   ---------------------------------------------------------
   Proxies AI requests to OpenRouter. The API key lives ONLY here,
   in a Vercel Environment Variable (OPENROUTER_API_KEY) — it is never
   sent to the browser and never stored in the repository.

   The browser calls  POST /api/ai  with the chat payload; this function
   adds the secret key server-side and forwards it to OpenRouter.
   ========================================================= */
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: { message: 'Method not allowed' } });
    return;
  }

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    res.status(500).json({ error: { message: 'OPENROUTER_API_KEY is not set in Vercel environment variables.' } });
    return;
  }

  try {
    // req.body is already parsed by Vercel when Content-Type is application/json
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': req.headers.origin || req.headers.referer || 'https://vercel.app',
        'X-Title': 'English for Python'
      },
      body: JSON.stringify(payload)
    });

    const data = await upstream.json().catch(() => ({}));
    res.status(upstream.status).json(data);
  } catch (e) {
    res.status(500).json({ error: { message: e.message || 'AI proxy error' } });
  }
};
