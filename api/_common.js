export function checkAccess(req) {
  const expected = process.env.APP_ACCESS_CODE;
  if (!expected) return true;
  const supplied = req.headers["x-sugga-access-code"];
  return typeof supplied === "string" && supplied === expected;
}

export function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}
