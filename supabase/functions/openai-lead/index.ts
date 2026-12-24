// Başvuru kaydedildikten sonra OpenAI Conversions API'ye lead_created gönderir.
// Doküman: https://developers.openai.com/ads/conversions-api
//
// Gerekli secret: OPENAI_ADS_API_KEY (yalnızca Supabase Secrets'ta durur)
// İsteğe bağlı:   OPENAI_ADS_VALIDATE_ONLY=true  -> OpenAI olayı doğrular ama kaydetmez
//                 OPENAI_ADS_SEND_CONTACT=true   -> telefon ve e-postanın SHA-256 özetini de gönderir
// İsim, şehir ve "kimin için" bilgisi hiçbir durumda gönderilmez.

const PIXEL_ID = "XZqMB2K9rSZUWJ2M3XvTue";
const SITE = "https://brainfitnarlidere.com";
const MAX_AGE_MS = 15 * 60 * 1000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Lead = { id: string; created_at: string; phone?: string | null; email?: string | null };

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// "0555 123 45 67" -> "905551234567"
function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  const full = digits.length === 10 ? "90" + digits : digits;
  return full.length >= 8 && full.length <= 15 ? full : null;
}

function reference(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() && value.length <= 2048 ? value : undefined;
}

async function findLead(id: string): Promise<Lead | null> {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const url = `${Deno.env.get("SUPABASE_URL")}/rest/v1/leads?id=eq.${id}&select=id,created_at,phone,email`;
  const res = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (!res.ok) throw new Error(`leads okunamadı: ${res.status}`);
  return (await res.json())[0] ?? null;
}

async function send(event: unknown): Promise<Response> {
  const request = () =>
    fetch(`https://bzr.openai.com/v1/events?pid=${PIXEL_ID}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${Deno.env.get("OPENAI_ADS_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        validate_only: Deno.env.get("OPENAI_ADS_VALIDATE_ONLY") === "true",
        events: [event],
      }),
    });
  const res = await request();
  // Aynı olay kimliğiyle tekrar göndermek güvenlidir, çift sayılmaz.
  return res.status >= 500 ? await request() : res;
}

export async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  if (req.headers.get("origin") !== SITE) return new Response(null, { status: 403 });

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 8192) return new Response(null, { status: 413 });
    body = JSON.parse(text) ?? {};
  } catch {
    return new Response(null, { status: 400 });
  }
  const leadId = body.lead_id;
  if (typeof leadId !== "string" || !UUID.test(leadId)) return new Response(null, { status: 400 });

  try {
    const lead = await findLead(leadId);
    if (!lead) return new Response(null, { status: 404 });
    const createdAt = Date.parse(lead.created_at);
    if (Date.now() - createdAt > MAX_AGE_MS) return new Response(null, { status: 410 });

    const user: Record<string, unknown> = {};
    const obref = reference(body.obref);
    if (obref) user.obref = obref;
    if (Deno.env.get("OPENAI_ADS_SEND_CONTACT") === "true") {
      const phone = lead.phone ? normalizePhone(lead.phone) : null;
      const email = lead.email?.trim().toLowerCase();
      if (phone) user.phone_numbers_sha256 = [await sha256(phone)];
      if (email) user.emails_sha256 = [await sha256(email)];
    }

    const res = await send({
      id: lead.id, // tarayıcı pixel'i de aynı event_id'yi kullanır
      type: "lead_created",
      timestamp_ms: createdAt,
      oppref: reference(body.oppref),
      source_url: `${SITE}/`,
      action_source: "web",
      user,
      data: { type: "customer_action" },
    });
    if (!res.ok) {
      console.error("OpenAI hatası", res.status, (await res.text()).slice(0, 500));
      return new Response(null, { status: 502 });
    }
    return new Response(null, { status: 204 });
  } catch (err) {
    console.error("openai-lead hatası", err instanceof Error ? err.message : "bilinmiyor");
    return new Response(null, { status: 500 });
  }
}

Deno.serve(handler);
