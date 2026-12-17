const encoder = new TextEncoder();

function decodeBase64Url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, c => c.charCodeAt(0));
}

function page(title, message, valid = false) {
  const color = valid ? "#16a36a" : "#d64b59";
  const safeTitle = String(title).replace(/[&<>"']/g, "");
  const safeMessage = String(message).replace(/[&<>"']/g, "");

  return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeTitle} | EDITING FOUNDATION</title>
<style>
body{margin:0;background:#090810;color:#fff;font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh}
main{width:min(88%,440px);background:#171321;border:1px solid ${color};border-radius:22px;padding:30px;box-sizing:border-box;text-align:center}
h1{color:${color};font-size:25px}
p{color:#d5cce2;line-height:1.6}
small{color:#9488a5}
</style>
</head>
<body><main>
<h1>${safeTitle}</h1>
<p>${safeMessage}</p>
<small>EDITING FOUNDATION · OFFICIAL CARD VERIFICATION</small>
</main></body></html>`, {
    status: 200,
    headers: { "content-type": "text/html; charset=UTF-8", "cache-control": "no-store" }
  });
}

async function verify(request, env) {
  if (request.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const token = new URL(request.url).searchParams.get("token");
    if (!token || token.length > 4096) {
      return page("INVALID QR CODE", "No valid verification token was provided.");
    }

    const parts = token.split(".");
    if (parts.length !== 2) {
      return page("INVALID QR CODE", "The QR token format is invalid.");
    }

    const [payloadPart, signaturePart] = parts;
    const payloadBytes = decodeBase64Url(payloadPart);
    const signatureBytes = decodeBase64Url(signaturePart);
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes));

    if (
      payload.v !== 2 ||
      typeof payload.memberId !== "string" ||
      typeof payload.cardSerial !== "string" ||
      !Number.isInteger(payload.tokenVersion) ||
      payload.tokenVersion < 1
    ) {
      return page("INVALID QR CODE", "The QR token data is invalid.");
    }

    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(env.CARD_QR_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const signatureValid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes,
      encoder.encode(payloadPart)
    );

    if (!signatureValid) {
      return page("INVALID QR CODE", "The security signature does not match.");
    }

    const base = env.SUPABASE_URL.replace(/\/$/, "");
    const headers = {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`
    };

    const cardUrl = new URL(`${base}/rest/v1/member_cards`);
    cardUrl.searchParams.set(
      "select",
      "id,member_id,card_serial,card_status,token_version"
    );
    cardUrl.searchParams.set("card_serial", `eq.${payload.cardSerial}`);
    cardUrl.searchParams.set("limit", "1");

    const cardResponse = await fetch(cardUrl, { headers });
    if (!cardResponse.ok) throw new Error("Database request failed.");

    const cards = await cardResponse.json();
    const card = cards[0];

    if (!card) {
      return page("CARD NOT FOUND", "This card does not exist in our official records.");
    }

    if (
      card.card_status !== "issued" ||
      card.token_version !== payload.tokenVersion
    ) {
      return page("CARD REVOKED", "This card is no longer valid. Do not accept it.");
    }

    const memberUrl = new URL(`${base}/rest/v1/members`);
    memberUrl.searchParams.set(
      "select",
      "member_id,membership_status,membership_tier"
    );
    memberUrl.searchParams.set("id", `eq.${card.member_id}`);
    memberUrl.searchParams.set("limit", "1");

    const memberResponse = await fetch(memberUrl, { headers });
    if (!memberResponse.ok) throw new Error("Database request failed.");

    const members = await memberResponse.json();
    const member = members[0];

    if (!member || member.membership_status !== "active") {
      return page("MEMBERSHIP INACTIVE", "This membership is not currently active.");
    }

    if (member.member_id !== payload.memberId) {
      return page("INVALID CARD", "The member identity does not match our records.");
    }

    return page(
      "AUTHENTIC CARD",
      `Member ID: ${member.member_id} · Tier: ${member.membership_tier} · Card serial: ${card.card_serial}. This card is currently issued and the membership is active.`,
      true
    );
  } catch (error) {
    console.error("QR verification failed:", error.message);
    return page("VERIFICATION UNAVAILABLE", "We could not complete the live database check. Please try again later.");
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/verify") {
      if (!env.CARD_QR_SECRET || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
        return page("VERIFICATION UNAVAILABLE", "The verification service is not configured yet.");
      }
      return verify(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
