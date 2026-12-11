import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { dispatchCallBooked } from "@/lib/github";

// Cal.com's native webhook, no Zapier/Make relay needed - Settings -> Developer ->
// Webhooks in Cal.com, pointed at this URL, "Booking Created" trigger only, with a
// secret matching CAL_WEBHOOK_SECRET below. Cal.com signs the raw request body with
// that secret (HMAC-SHA256, hex) in the x-cal-signature-256 header.
//
// Slug -> route is hardcoded to the real event types (see config/system.yaml
// booking.links) rather than guessed from anything in the payload.
//
// The two original website intros have a fixed ICP. The general intro call (Dec 2026,
// the website's main CTA, Foundations-first) can be anyone, so its ICP and offer come
// from two of its booking questions instead (see readIcp/readOffer below).
type Route = { icp: "startups" | "churches" | "from-answers"; offer: "website" | "systems" | "from-answers" };
const SLUG_TO_ROUTE: Record<string, Route> = {
  intro: { icp: "startups", offer: "website" },
  "church-website-intro-call": { icp: "churches", offer: "website" },
  "intro-call": { icp: "from-answers", offer: "from-answers" },
  // AI & Systems intro (Dec 2026). The systems offer, upgraded to "both" when "What are
  // you interested in?" includes a website option (see systemsOffer). Church vs business
  // comes from the answers. Its form uses Cal.com's built-in "title" field relabeled as
  // Organization Name and "notes" relabeled as "Where does your team feel stuck".
  "ai-systems-intro-call": { icp: "from-answers", offer: "systems" },
};

type CalResponse = { label?: string; value?: unknown };

function valueText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(valueText).filter(Boolean).join(", ");
  if (typeof value === "object") {
    const v = value as Record<string, unknown>;
    // Cal.com location answers look like { value: "...", optionValue: "..." }
    return valueText(v.value ?? v.optionValue ?? "");
  }
  return String(value);
}

// Booking-form answers as "Question: answer" lines. Skips the built-ins the payload
// already carries (name, email) and empty answers.
function flattenAnswers(responses: Record<string, CalResponse> | undefined): string {
  if (!responses) return "";
  const skip = new Set(["name", "email", "guests", "location", "rescheduleReason"]);
  return Object.entries(responses)
    .filter(([key]) => !skip.has(key))
    .map(([key, r]) => [r?.label || key, valueText(r?.value)] as const)
    .filter(([, text]) => text.length > 0)
    .map(([label, text]) => `${label}: ${text}`)
    .join("\n");
}

// "What do you need help with?" (identifier help_with): Website / AI & systems / Both /
// Not sure. Anything unreadable counts as "unsure" so the brief covers both sides.
function readOffer(responses: Record<string, CalResponse> | undefined): "website" | "systems" | "both" | "unsure" {
  const text = valueText(responses?.help_with?.value).toLowerCase();
  if (!text) return "unsure";
  if (text.includes("both")) return "both";
  if (text.includes("not sure") || text.includes("unsure")) return "unsure";
  if (text.includes("ai") || text.includes("system")) return "systems";
  if (text.includes("web")) return "website";
  return "unsure";
}

// AI & Systems intro: "What are you interested in?" is a multi-select. Its identifier is
// whatever Cal.com generated from the label, so match on the key or label instead of a
// fixed name. Picking the website option means the brief should cover both offers.
function systemsOffer(responses: Record<string, CalResponse> | undefined): "systems" | "both" {
  if (!responses) return "systems";
  const interest = Object.entries(responses).find(
    ([key, r]) => /interest/i.test(key) || /interested in/i.test(r?.label ?? ""),
  );
  const text = valueText(interest?.[1]?.value).toLowerCase();
  return text.includes("website") ? "both" : "systems";
}

// "What kind of organization?" (identifier org_type) if the form has it; otherwise a
// church-sounding role or organization name. Everything that isn't a church uses the
// startups lane (businesses, agencies, startups).
function readIcp(responses: Record<string, CalResponse> | undefined): "startups" | "churches" {
  const orgType = valueText(responses?.org_type?.value).toLowerCase();
  if (orgType) return orgType.includes("church") ? "churches" : "startups";
  const signals = [
    responses?.role?.value,
    responses?.["Your-role"]?.value,
    responses?.["Role-Title"]?.value,
    responses?.company?.value,
    responses?.organization?.value,
    responses?.title?.value,
  ]
    .map((v) => valueText(v).toLowerCase())
    .join(" ");
  return /\b(pastor|church|ministr|parish|diocese|chapel)/.test(signals) ? "churches" : "startups";
}

function verifySignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Cal.com's UTM tracking metadata has moved between a couple of shapes across API
// versions - check the plausible spots rather than betting on exactly one.
function extractUtmSource(payload: Record<string, unknown>): string | undefined {
  const tracking = (payload.tracking ?? payload.metadata) as Record<string, unknown> | undefined;
  const val = tracking?.utmSource ?? tracking?.utm_source;
  return typeof val === "string" ? val : undefined;
}

export async function POST(req: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  if (!secret || !token) {
    console.error("CAL_WEBHOOK_SECRET or GITHUB_DISPATCH_TOKEN not set - dropping webhook.");
    // 200 so Cal.com doesn't hammer retries over a config problem only we can fix.
    return NextResponse.json({ ok: false, error: "not configured" }, { status: 200 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-cal-signature-256");
  if (!verifySignature(rawBody, signature, secret)) {
    console.error("Cal.com webhook: bad signature.");
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let event: { triggerEvent?: string; payload?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (event.triggerEvent !== "BOOKING_CREATED") {
    // We only asked Cal.com to send this trigger, but ignore anything else cleanly.
    return NextResponse.json({ ok: true, ignored: event.triggerEvent ?? "unknown" });
  }

  const payload = event.payload ?? {};
  const slug =
    (payload.type as string | undefined) ??
    ((payload.eventType as Record<string, unknown> | undefined)?.slug as string | undefined);
  const route = slug ? SLUG_TO_ROUTE[slug] : undefined;
  if (!route) {
    console.error(`Cal.com webhook: unrecognized event-type slug "${slug}" - not dispatching.`);
    return NextResponse.json({ error: `Unrecognized event type: ${slug}` }, { status: 400 });
  }

  const attendees = (payload.attendees as { name?: string; email?: string }[] | undefined) ?? [];
  const attendee = attendees[0];
  const startTime = payload.startTime as string | undefined;
  if (!attendee?.email || !startTime) {
    console.error("Cal.com webhook: missing attendee or startTime.", JSON.stringify(payload));
    return NextResponse.json({ error: "Missing attendee or startTime in payload." }, { status: 400 });
  }

  // Best-effort org name from a custom booking question, if one exists on this event
  // type - not all of them have one, so this is allowed to come up empty.
  const responses = payload.responses as Record<string, CalResponse> | undefined;
  const orgName =
    valueText(responses?.company?.value) ||
    valueText(responses?.organization?.value) ||
    valueText(responses?.churchName?.value) ||
    (route.offer === "systems" ? valueText(responses?.title?.value) : "") ||
    undefined;
  const icp = route.icp === "from-answers" ? readIcp(responses) : route.icp;
  const offer =
    route.offer === "from-answers"
      ? readOffer(responses)
      : route.offer === "systems"
        ? systemsOffer(responses)
        : route.offer;
  const answers = flattenAnswers(responses);

  try {
    await dispatchCallBooked(
      {
        name: attendee.name ?? attendee.email,
        email: attendee.email,
        icp,
        appointment_time: startTime,
        org_name: orgName,
        offer,
        answers,
        source: `cal.com webhook${extractUtmSource(payload) ? ` (${extractUtmSource(payload)})` : ""}`,
      },
      token
    );
  } catch (err) {
    console.error("Cal.com webhook: dispatch failed.", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Dispatch failed." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
