/**
 * OpenRouter configuration — English for Python
 *
 * The API key is NO LONGER stored here. It lives only in a Vercel
 * Environment Variable (OPENROUTER_API_KEY) and is used server-side by the
 * serverless function at /api/ai. The browser never sees the key.
 *
 * This file now only keeps the base URL (and an OPTIONAL local key for
 * offline development — leave it empty in any committed/public version).
 */

const OPENROUTER_API_KEY = '';                       // keep EMPTY in the repo
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

// Make globally available (empty key => the app uses the /api/ai proxy)
window.OPENROUTER_API_KEY = OPENROUTER_API_KEY;
window.OPENROUTER_BASE_URL = OPENROUTER_BASE_URL;
