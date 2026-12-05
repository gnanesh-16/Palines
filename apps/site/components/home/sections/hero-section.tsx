import Link from "next/link";
import {
  GmailIcon,
  GoogleCalendarIcon,
  ScribbleUnderline,
} from "../palines-icons";

export const HeroSection = () => (
  <section className="xhero" aria-labelledby="home-title">
    <h1 id="home-title">
      <span>The personal agent</span>
      <span>with its own computer</span>
      <span className="u">
        that asks{" "}
        <span className="uw">
          first.
          <ScribbleUnderline />
        </span>
      </span>
    </h1>
    <p className="sub">
      Palines chases{" "}
      <span className="ii">
        <GmailIcon />
      </span>{" "}
      invoices, preps your{" "}
      <span className="ii">
        <GoogleCalendarIcon />
      </span>{" "}
      calls and cancels trials, and asks before it acts for you.
    </p>
    <div className="rw-hero-ctas">
      <Link className="cta-b" href="/app">
        Message Palines
      </Link>
      <Link className="cta-sec" href="/create">
        Build your own app
      </Link>
    </div>
  </section>
);
