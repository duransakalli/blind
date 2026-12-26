export const metadata = { title: "Privacy" };
export default function Privacy() {
  return (
    <div className="wrap blockspace">
      <h1>Privacy</h1>
      <div className="max-w-2xl space-y-5">
        <p>
          We use the contact and project details you submit to respond to your
          request, plan measurements and prepare a quote.
        </p>
        <p>
          Vercel hosts this site. Cloudflare Turnstile helps prevent automated
          submissions. Resend delivers your request to our team by email. These
          services may process technical information such as your IP address and
          may process data outside Canada.
        </p>
        <p>
          We keep requests in our mailbox for follow-up. The website has no
          separate customer database. Please avoid including sensitive
          information.
        </p>
        <p>
          To ask about your information or request a correction or deletion,
          reply to our email or use the{" "}
          <a className="underline" href="/#quote">
            contact form
          </a>
          .
        </p>
      </div>
    </div>
  );
}
