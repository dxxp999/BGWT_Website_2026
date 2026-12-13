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
  let data;
  try {
    data = req.body;
    if (typeof data === "string") data = JSON.parse(data);
  } catch {
    return end(400);
  }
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
    if (raw.trim()) row[key.toLowerCase()] = raw.trim();
  }
  if (
    !/^\S+@\S+\.\S+$/.test(row.email) ||
    !["Phone", "Email"].includes(row.preference) ||
    (row.preference === "Phone" && !row.phone) ||
    (row.phone && !/^[+0-9 ]{7,20}$/.test(row.phone))
  )
    return end(400);
  // Only log fixed codes. Never log credentials, personal details or database responses.
  const fail = (status, code, dbCode) => {
    console.error(
      "BGWT enquiry",
      code,
      typeof dbCode === "string" && /^(PGRST[0-9]{3}|[A-Z0-9]{5})$/.test(dbCode)
        ? dbCode
        : "",
    );
    return res.status(status).json({ ok: false, code });
  };
  const clean = (value) =>
    (value || "")
      .trim()
      .replace(/^(['"])(.*)\1$/, "$2")
      .trim();
  const project =
    clean(process.env.SUPABASE_URL) ||
    clean(process.env.NEXT_PUBLIC_SUPABASE_URL) ||
    clean(process.env.VITE_SUPABASE_URL);
  const key =
    clean(process.env.SUPABASE_SECRET_KEY) ||
    clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!project) return fail(503, "PROJECT_URL_MISSING");
  if (!key) return fail(503, "SERVER_KEY_MISSING");
  let endpoint;
  try {
    let url = new URL(project);
    // Accept a project dashboard link, but never send the key to the dashboard.
    const dashboard = url.pathname.match(/^\/dashboard\/project\/([a-z0-9]{20})(?:\/|$)/);
    if (url.origin === "https://supabase.com" && dashboard) {
      url = new URL("https://" + dashboard[1] + ".supabase.co");
    }
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.hostname === "supabase.com" ||
      url.hostname === "app.supabase.com"
    )
      throw Error();
    endpoint = new URL("/rest/v1/bgwt_enquiries", url);
  } catch {
    return fail(503, "PROJECT_URL_INVALID");
  }
  const headers = {
    apikey: key,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  if (key.startsWith("eyJ")) {
    try {
      const payload = JSON.parse(
        Buffer.from(key.split(".")[1], "base64url").toString(),
      );
      if (payload.role !== "service_role")
        return fail(503, "SERVER_KEY_INVALID");
      headers.Authorization = "Bearer " + key;
    } catch {
      return fail(503, "SERVER_KEY_INVALID");
    }
  } else if (!key.startsWith("sb_secret_"))
    return fail(503, "SERVER_KEY_INVALID");
  try {
    const result = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(9500),
      redirect: "error",
    });
    if (result.status === 201) return end(201);
    const { code } = await result.json().catch(() => ({}));
    if (code === "42501" || result.status === 403)
      return fail(502, "DB_PERMISSION", code);
    if (result.status === 401) return fail(502, "DB_AUTH", code);
    if (result.status === 404 || code === "42P01")
      return fail(502, "DB_TABLE", code);
    if (result.status === 400 || result.status === 409)
      return fail(502, "DB_SCHEMA", code);
    return fail(502, "DB_REJECTED", code);
  } catch (e) {
    return fail(
      502,
      e.name === "TimeoutError" ? "DB_TIMEOUT" : "DB_CONNECTION",
    );
  }
}
