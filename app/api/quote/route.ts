import { options } from "../../catalog";

function failure(error: string, status = 422) {
  return Response.json({ error }, { status });
}
const unavailable =
  "The quote form is temporarily unavailable. Please try again later.";
export async function POST(request: Request) {
  const env = process.env;
  if (Number(request.headers.get("content-length")) > 24000)
    return failure("Request too large.", 413);
  const data = await request.formData().catch(() => null);
  if (!data) return failure("Invalid form.", 400);
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const name = field("name"),
    city = field("city"),
    contact = field("contact");
  const count = field("count"),
    product = field("product"),
    message = field("message");
  if (
    !name ||
    !city ||
    name.length > 80 ||
    city.length > 80 ||
    /[\r\n]/.test(name + city)
  )
    return failure("Enter your name and city.");
  const email = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(contact);
  const phone =
    /^\+?[0-9() .-]+$/.test(contact) &&
    /^1?\d{10}$/.test(contact.replace(/\D/g, ""));
  if (contact.length > 160 || !(email || phone))
    return failure("Enter a valid email or a 10-digit phone number.");
  if (
    !options.includes(product) ||
    (count && !/^[1-9]\d{0,3}$/.test(count)) ||
    message.length > 1500
  )
    return failure("Check your shade type, window count and message.");
  if (
    !env.RESEND_API_KEY ||
    !env.QUOTE_FROM ||
    !env.QUOTE_TO ||
    !env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    !env.TURNSTILE_SECRET_KEY
  )
    return failure(unavailable, 503);
  const token = field("cf-turnstile-response");
  if (!token || token.length > 2048)
    return failure("Please complete the security check.", 403);
  try {
    const check = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    const verified = await check.json();
    if (
      !check.ok ||
      !verified.success ||
      verified.action !== "quote" ||
      verified.hostname !== new URL(request.url).hostname
    )
      return failure("Security check failed. Please try again.", 403);
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.QUOTE_FROM,
        to: [env.QUOTE_TO],
        reply_to: email ? contact : undefined,
        subject: "Quote request – " + city + " – " + product,
        text: [
          "Name: " + name,
          "Contact: " + contact,
          "City: " + city,
          "Shades: " + product,
          "Windows: " + (count || "Unknown"),
          "",
          message,
        ].join("\n"),
      }),
    });
    if (result.ok && (await result.json()).id)
      return Response.json({ ok: true });
  } catch {
    return failure(
      "We couldn’t confirm submission. Please try again later.",
      502,
    );
  }
  return failure(unavailable, 502);
}
