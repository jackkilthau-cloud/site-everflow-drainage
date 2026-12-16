// Cloudflare Pages Function: validates a lead and forwards it to a GHL Inbound Webhook.
// Set GHL_WEBHOOK_URL in Cloudflare Pages > Settings > Environment variables.
interface Env { GHL_WEBHOOK_URL?: string }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let d: Record<string, unknown>;
  try { d = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (d.company) return json({ ok: true }); // honeypot: pretend success

  const firstName = String(d.firstName ?? '').trim().slice(0, 80);
  const phone = String(d.phone ?? '').replace(/[^\d+]/g, '').slice(0, 20);
  if (!firstName || phone.replace(/\D/g, '').length < 10) return json({ ok: false, error: 'invalid' }, 422);

  const lead = {
    firstName,
    phone,
    email: String(d.email ?? '').trim().slice(0, 120),
    postalCode: String(d.postal ?? '').toUpperCase().trim().slice(0, 7),
    problem: String(d.problem ?? '').slice(0, 120),
    urgency: String(d.urgency ?? '').slice(0, 60),
    note: String(d.note ?? '').slice(0, 1000),
    smsConsent: Boolean(d.smsConsent),
    consentAt: d.smsConsent ? String(d.consentAt ?? new Date().toISOString()) : null,
    page: String(d.page ?? '').slice(0, 300),
    source: String(d.source ?? 'popup').slice(0, 30),
    utm: typeof d.utm === 'object' && d.utm ? d.utm : {},
    submittedAt: new Date().toISOString(),
  };

  if (!env.GHL_WEBHOOK_URL) return json({ ok: false, error: 'not_configured' }, 500);
  const res = await fetch(env.GHL_WEBHOOK_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(lead) });
  if (!res.ok) return json({ ok: false, error: 'upstream' }, 502);
  return json({ ok: true });
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}
