import Link from "next/link";

export const CtaSection = () => (
  <section className="narrow cta" aria-labelledby="cta-heading">
    <h2 id="cta-heading">Give Palines its first job</h2>
    <div className="row">
      <div className="txt">
        <div className="s">Message it on WhatsApp or Telegram.</div>
      </div>
      <Link className="btn" href="/app">
        Start
      </Link>
    </div>
  </section>
);
