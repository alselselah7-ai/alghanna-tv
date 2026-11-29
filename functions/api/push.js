// Admin push notifications via OneSignal. The REST API key stays server-side
// (Pages secret ONESIGNAL_REST_API_KEY). Auth: the admin types a notification
// password each time (never stored in the browser); it is checked here against
// the Pages secret ADMIN_PUSH_PASSWORD. No long-lived token lives in the browser.
async function sha(s) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}
async function passwordOk(given, expected) {
  const a = await sha(given), b = await sha(expected);
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
const APP_ID = "02173c89-7ed7-4028-b09d-308822d8b492";

// Preview safety: preview deployments (*.alghanna-tv.pages.dev) share the real
// OneSignal key and app, so they must never send. They run in dry-run mode:
// everything is checked (password, fields) but nothing is sent to OneSignal.
// Real sending happens only on the production host. PUSH_DRY_RUN=1 forces dry-run anywhere.
function isDryRun(request, env) {
  if (env.PUSH_DRY_RUN === "1") return true;
  let host = "";
  try { host = new URL(request.url).hostname.toLowerCase(); } catch (e) { return true; }
  if (host === "alghanna-tv.pages.dev") return false;
  if (host.endsWith(".pages.dev")) return true;
  return false;
}

// Best-effort attempt limit per client IP (per server instance, in memory):
// at most 8 attempts per 10 minutes, then 429. Wrong passwords also wait 800 ms.
const attempts = new Map();
function tooMany(ip) {
  const now = Date.now();
  const win = 10 * 60 * 1000;
  const list = (attempts.get(ip) || []).filter((x) => now - x < win);
  if (list.length >= 8) { attempts.set(ip, list); return true; }
  list.push(now);
  attempts.set(ip, list);
  if (attempts.size > 500) { for (const k of attempts.keys()) { if (!(attempts.get(k) || []).some((x) => now - x < win)) attempts.delete(k); } }
  return false;
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json" } });
}

async function sendWithSegments(key, payload, segment) {
  const body = Object.assign({}, payload, { included_segments: [segment] });
  const r = await fetch("https://api.onesignal.com/notifications?c=push", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Key " + key },
    body: JSON.stringify(body)
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok && !data.errors, status: r.status, data };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (tooMany(ip)) return json({ ok: false, error: "too_many_attempts" }, 429);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: "bad_json" }, 400); }
  const title = (body.title || "").toString().trim().slice(0, 120);
  const message = (body.message || "").toString().trim().slice(0, 500);
  const link = (body.url || "").toString().trim().slice(0, 300);
  if (!title || !message) return json({ ok: false, error: "missing_fields" }, 400);

  if (!env.ADMIN_PUSH_PASSWORD) return json({ ok: false, error: "server_not_configured" }, 500);
  const given = (body.password || "").toString();
  if (!given || !(await passwordOk(given, env.ADMIN_PUSH_PASSWORD))) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ ok: false, error: "bad_password" }, 401);
  }

  if (isDryRun(request, env)) return json({ ok: true, dry_run: true, recipients: 0, id: null });

  if (!env.ONESIGNAL_REST_API_KEY) return json({ ok: false, error: "server_not_configured" }, 500);

  const payload = {
    app_id: APP_ID,
    target_channel: "push",
    headings: { en: title, ar: title },
    contents: { en: message, ar: message }
  };
  if (/^https:\/\//.test(link)) payload.url = link;

  let res = await sendWithSegments(env.ONESIGNAL_REST_API_KEY, payload, "Total Subscriptions");
  if (!res.ok && JSON.stringify(res.data).indexOf("egment") !== -1) {
    res = await sendWithSegments(env.ONESIGNAL_REST_API_KEY, payload, "Subscribed Users");
  }
  if (!res.ok) {
    const errs = res.data.errors || res.data;
    if (JSON.stringify(errs).indexOf("not subscribed") !== -1) return json({ ok: false, error: "no_subscribers" }, 200);
    return json({ ok: false, error: "onesignal_error", status: res.status, detail: errs }, 502);
  }
  return json({ ok: true, id: res.data.id || null, recipients: res.data.recipients != null ? res.data.recipients : null });
}

// Public inbox: recent notifications sent through OneSignal (title, text, time, link).
export async function onRequestGet(context) {
  const { env } = context;
  if (!env.ONESIGNAL_REST_API_KEY) return json({ ok: false, error: "server_not_configured" }, 500);
  try {
    const r = await fetch("https://api.onesignal.com/notifications?app_id=" + APP_ID + "&limit=30", {
      headers: { Authorization: "Key " + env.ONESIGNAL_REST_API_KEY }
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !Array.isArray(d.notifications)) return json({ ok: false, error: "list_failed" }, 502);
    const items = d.notifications
      .filter((n) => !n.canceled)
      .map((n) => ({
        id: n.id,
        title: (n.headings && (n.headings.ar || n.headings.en)) || "",
        message: (n.contents && (n.contents.ar || n.contents.en)) || "",
        url: n.url || "",
        t: n.send_after || n.queued_at || 0
      }))
      .sort((a, b) => b.t - a.t);
    return new Response(JSON.stringify({ ok: true, items }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=30" }
    });
  } catch (e) {
    return json({ ok: false, error: "list_failed" }, 502);
  }
}
