import { checkAccess, json } from "./_common.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "GET method required." });
  if (!checkAccess(req)) return json(res, 401, { error: "गलत access code." });

  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) return json(res, 500, { error: "Server पर REPLICATE_API_TOKEN सेट नहीं है." });

  const id = String(req.query?.id || "");
  if (!/^[a-zA-Z0-9_-]{5,100}$/.test(id)) return json(res, 400, { error: "Prediction ID गलत है." });

  try {
    const response = await fetch(`https://api.replicate.com/v1/predictions/${encodeURIComponent(id)}`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) {
      return json(res, response.status, { error: data?.detail || "Status प्राप्त नहीं हुआ." });
    }

    let videoUrl = null;
    if (typeof data.output === "string") videoUrl = data.output;
    else if (Array.isArray(data.output)) videoUrl = data.output.find(x => typeof x === "string" && x.startsWith("http")) || null;
    else if (data.output && typeof data.output.url === "string") videoUrl = data.output.url;

    return json(res, 200, {
      id: data.id,
      status: data.status,
      videoUrl,
      error: data.error || null,
      logs: data.logs || null
    });
  } catch {
    return json(res, 502, { error: "AI सेवा से status नहीं मिल पाया." });
  }
}
