// Minimal OpenAI-compatible client for Chat Completions
// Reads endpoint and API key from Vite env (import.meta.env)

const DEFAULT_BASE_URL = (import.meta && import.meta.env && import.meta.env.VITE_OPENAI_BASE_URL) || '/v1';
const DEFAULT_API_KEY = (import.meta && import.meta.env && import.meta.env.VITE_OPENAI_API_KEY) || '';

export function createOpenAIClient(options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const apiKey = options.apiKey || DEFAULT_API_KEY;

  async function chatCompletions({ model, messages, temperature, top_p, stream }) {
    const url = `${baseUrl.replace(/\/$/, '')}/chat/completions`;
    const headers = {
      'Content-Type': 'application/json',
    };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    const body = {
      model,
      messages,
      temperature: temperature ?? 0.3,
      top_p: top_p ?? 1,
      stream: Boolean(stream),
    };

    // Retry with exponential backoff on 429/503/network
    const maxAttempts = 4;
    let attempt = 0;
    let lastErr;
    while (attempt < maxAttempts) {
      attempt++;
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(body),
        });

        if (res.status === 429 || res.status === 503) {
          const retryAfter = parseInt(res.headers.get('retry-after') || '0', 10);
          const waitMs = (retryAfter ? retryAfter * 1000 : Math.min(1000 * Math.pow(2, attempt - 1), 8000));
          await new Promise(r => setTimeout(r, waitMs));
          continue;
        }

        if (!res.ok) {
          const text = await res.text().catch(() => '');
          throw new Error(`OpenAI API error ${res.status}: ${text}`);
        }

        if (stream) {
          return res.body; // caller handles ReadableStream
        }

        const data = await res.json();
        return data; // expected to contain choices[0].message.content
      } catch (e) {
        lastErr = e;
        // brief delay before retrying network errors
        if (attempt < maxAttempts) {
          await new Promise(r => setTimeout(r, Math.min(1000 * Math.pow(2, attempt - 1), 8000)));
          continue;
        }
      }
    }
    throw lastErr || new Error('OpenAI API request failed');
  }

  return {
    chatCompletions,
  };
}

export const openaiClient = createOpenAIClient();


