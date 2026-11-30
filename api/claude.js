// Server function: the browser sends a prompt here, this function adds the
// secret API key and forwards it to Anthropic, then streams the answer back.
// The key lives ONLY in the ANTHROPIC_API_KEY environment variable (set it in
// Vercel → Project → Settings → Environment Variables). Never put it in code.

const MODELS = {
  quick: process.env.MODEL_QUICK || "claude-haiku-5-5",     // draft replies
  default: process.env.MODEL_DEFAULT || "claude-sonnet-5-5", // inbox analysis
};
const MAX_TOKENS = { quick: 1200, default: 6000 }; // default = one batch of 10 emails
const MAX_PROMPT_CHARS = 80000; // stops anyone sending huge prompts on your credit

// Rate limit per visitor (by IP), per hour. One analysis = 4 calls of 10 emails,
// so 40 analysis calls = 10 analyses an hour. Draft replies have their own limit.
const LIMITS = { default: 40, quick: 80 };
const WINDOW_S = 3600;
const memory = new Map();

// Uses Upstash Redis if connected (shared across all servers, exact).
// Without it, counts in this server's memory (good enough, but resets on cold starts).
async function countHit(ip, tier) {
  const bucket = Math.floor(Date.now() / 1000 / WINDOW_S);
  const key = `rl:${tier}:${ip}:${bucket}`;
  const resetMs = (bucket + 1) * WINDOW_S * 1000 - Date.now();
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    try {
      const r = await fetch(url.replace(/\/$/, "") + "/pipeline", {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, String(WINDOW_S)]]),
      });
      const j = await r.json();
      const n = Number(j?.[0]?.result);
      if (Number.isFinite(n)) return { n, resetMs };
    } catch {}
  }
  if (memory.size > 5000) memory.clear();
  const n = (memory.get(key) || 0) + 1;
  memory.set(key, n);
  return { n, resetMs };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ code: "method", message: "Use POST." });
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return res.status(500).json({
      code: "no_key",
      message: "The API key isn't set yet. Add ANTHROPIC_API_KEY in Vercel and redeploy.",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const prompt = body && body.prompt;
  const tier = body && body.tier === "quick" ? "quick" : "default";
  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ code: "bad_request", message: "Missing prompt." });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return res.status(413).json({ code: "too_large", message: "That inbox is too large to analyze at once." });
  }

  const ip = String(req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || "unknown").split(",")[0].trim();
  const { n, resetMs } = await countHit(ip, tier);
  if (n > LIMITS[tier]) {
    const mins = Math.max(1, Math.ceil(resetMs / 60000));
    res.setHeader("Retry-After", String(Math.ceil(resetMs / 1000)));
    return res.status(429).json({
      code: "rate_limited",
      message: tier === "default"
        ? `You've used the 10 analyses allowed per hour. Try again in ${mins} min.`
        : `You've reached the hourly limit for draft replies. Try again in ${mins} min.`,
    });
  }

  const ac = new AbortController();
  res.on("close", () => { if (!res.writableEnded) ac.abort(); });

  let upstream;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: ac.signal,
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODELS[tier],
        max_tokens: MAX_TOKENS[tier],
        stream: true,
        messages: [{ role: "user", content: prompt }],
      }),
    });
  } catch (e) {
    if (ac.signal.aborted) return;
    return res.status(502).json({ code: "server_error", message: "Couldn't reach Anthropic." });
  }

  if (!upstream.ok) {
    let detail = "";
    try { detail = (await upstream.json())?.error?.message || ""; } catch {}
    const code = upstream.status === 429 || upstream.status === 529 ? "rate_limited" : "server_error";
    return res.status(code === "rate_limited" ? 429 : 502).json({
      code,
      message: detail || `Anthropic returned ${upstream.status}.`,
    });
  }

  // Stream back one JSON object per line: {"t":"text"} ... {"stop":"end_turn"}
  res.writeHead(200, {
    "content-type": "application/x-ndjson; charset=utf-8",
    "cache-control": "no-cache, no-transform",
    "x-accel-buffering": "no",
  });

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  let stop = null;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        let ev;
        try { ev = JSON.parse(line.slice(5)); } catch { continue; }
        if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") {
          res.write(JSON.stringify({ t: ev.delta.text }) + "\n");
        } else if (ev.type === "message_delta" && ev.delta?.stop_reason) {
          stop = ev.delta.stop_reason;
        } else if (ev.type === "error") {
          res.write(JSON.stringify({ error: ev.error?.message || "Anthropic error" }) + "\n");
        }
      }
    }
    res.write(JSON.stringify({ stop: stop || "end_turn" }) + "\n");
  } catch (e) {
    if (!ac.signal.aborted) res.write(JSON.stringify({ error: "The connection to Anthropic dropped." }) + "\n");
  }
  res.end();
}
