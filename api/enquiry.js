const allowed = [
  "Name",
  "Brand",
  "Email",
  "Preference",
  "Services",
  "Objectives",
  "Budget",
  "Details",
  "Phone",
  "Website",
  "BusinessType",
];
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const end = (code) => res.status(code).json({ ok: code === 201 });
  if (req.method !== "POST") return end(405);
  if (!req.headers["content-type"]?.startsWith("application/json"))
    return end(415);
  const data = req.body;
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    JSON.stringify(data).length > 12000
  )
    return end(400);
  const row = {};
  for (const [i, key] of allowed.entries()) {
    const raw = data[key] ?? "";
    if (
      typeof raw !== "string" ||
      raw.length > (key === "Details" ? 5000 : 500) ||
      (i < 8 && !raw.trim())
    )
      return end(400);
    row[key.toLowerCase()] = raw.trim() || null;
  }
  if (
    !/^\S+@\S+\.\S+$/.test(row.email) ||
    !["Phone", "Email"].includes(row.preference) ||
    (row.preference === "Phone" && !row.phone) ||
    (row.phone && !/^[+0-9 ]{7,20}$/.test(row.phone))
  )
    return end(400);
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) return end(503);
  try {
    const result = await fetch(new URL("/rest/v1/bgwt_enquiries", url), {
      method: "POST",
      headers: {
        apikey: key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    return end(result.status === 201 ? 201 : 502);
  } catch {
    return end(502);
  }
}
