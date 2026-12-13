import { checkAccess, json } from "./_common.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "POST method required." });
  if (!checkAccess(req)) return json(res, 401, { error: "गलत access code." });

  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) return json(res, 500, { error: "Server पर REPLICATE_API_TOKEN सेट नहीं है." });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const prompt = String(body?.prompt || "").trim();
  const aspect = body?.aspect === "9:16" ? "9:16" : "16:9";
  const resolution = body?.resolution === "720p" ? "720p" : "480p";

  if (prompt.length < 8) return json(res, 400, { error: "कृपया कम से कम 8 अक्षरों का prompt लिखें." });
  if (prompt.length > 1800) return json(res, 400, { error: "Prompt 1800 अक्षरों से छोटा रखें." });

  try {
    const response = await fetch("https://api.replicate.com/v1/models/wan-video/wan-2.2-t2v-fast/predictions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        input: {
          prompt,
          go_fast: true,
          num_frames: 81,
          resolution,
          aspect_ratio: aspect,
          frames_per_second: 16,
          sample_shift: 12,
          optimize_prompt: false
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return json(res, response.status, {
        error: data?.detail || data?.error || "Replicate ने वीडियो जॉब स्वीकार नहीं किया."
      });
    }

    return json(res, 200, {
      id: data.id,
      status: data.status,
      message: "वीडियो जनरेशन शुरू हो गया है."
    });
  } catch (error) {
    return json(res, 502, { error: "AI सेवा से संपर्क नहीं हो पाया. कुछ देर बाद कोशिश करें." });
  }
}
