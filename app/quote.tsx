"use client";
import Script from "next/script";
import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { options, products } from "./catalog";

const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export function Quote({ city = "" }: { city?: string }) {
  const [selection, setSelection] = useState(options[0]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("product");
    setSelection(products.find((p) => p.slug === slug)?.name ?? options[0]);
  }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const result = await fetch("/api/quote", { method: "POST", body: data });
      if (result.ok) setDone(true);
      else setError((await result.json()).error);
    } catch {
      setError(
        "We couldn’t confirm submission. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
      const widget = (window as Window & { turnstile?: { reset: () => void } })
        .turnstile;
      widget?.reset();
    }
  }
  return (
    <section id="quote">
      <div className="wrap blockspace grid md:grid-cols-[2fr_3fr] gap-10">
        <div>
          <p className="label">Get in touch</p>
          <h2>Request a quote</h2>
          <p>
            No measurements needed.
            <br />
            We’ll get back to you within 24 hours.
          </p>
        </div>
        {done ? (
          <div role="status">
            <CheckCircle />
            <h3>Thank you for your request!</h3>
            We’ll contact you within 24 hours to discuss your windows.
          </div>
        ) : (
          <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5">
            <label>
              Name
              <input name="name" autoComplete="name" maxLength={80} required />
            </label>
            <label>
              City
              <input
                name="city"
                defaultValue={city}
                autoComplete="address-level2"
                maxLength={80}
                required
              />
            </label>
            <label className="wide">
              Email or phone number
              <input name="contact" maxLength={160} required />
            </label>
            <label>
              Shade type
              <select
                name="product"
                value={selection}
                onChange={(e) => setSelection(e.target.value)}
              >
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label>
              Windows (optional)
              <input
                name="count"
                type="number"
                min="1"
                max="9999"
                inputMode="numeric"
              />
            </label>
            <label className="wide">
              Project details (optional)
              <textarea rows={3} name="message" maxLength={1500} />
            </label>
            <p className="wide text-sm">
              We’ll use these details to respond to your request.{" "}
              <a href="/privacy" className="underline">
                Privacy
              </a>
            </p>
            {key && (
              <div className="wide">
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" />
                <div
                  className="cf-turnstile"
                  data-sitekey={key}
                  data-size="flexible"
                  data-action="quote"
                />
              </div>
            )}
            {error && (
              <p className="wide" role="alert">
                {error}
              </p>
            )}
            <button className="button wide justify-self-start" disabled={busy}>
              {busy ? "Sending…" : "Send Request"}
              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
