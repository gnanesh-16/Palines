import {
  GmailIcon,
  GoogleCalendarIcon,
  GoogleDriveIcon,
} from "../palines-icons";
import { CapabilitiesGrid } from "./capabilities-grid";

export const FeaturesSection = () => (
  <section className="fcs" id="features" aria-label="Features">
    <article className="fc">
      <div className="fct">
        <span className="fcb">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.1A8.5 8.5 0 1 1 21 12Z" />
          </svg>
        </span>
        <h3>It starts with a message.</h3>
        <p>
          Text Palines on WhatsApp or Telegram and say what you need. If it is
          not sure, it comes back with a question first.
        </p>
      </div>
      <div className="fcv" aria-hidden="true">
        <div className="msgbox">
          <div className="mt">
            <i className="caret" />
            <span className="typ">Chase the Acme invoice</span>
          </div>
          <div className="mi">
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M16 12v1.5a3 3 0 0 0 6 0V12a10 10 0 1 0-4 8" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
            </svg>
          </div>
        </div>
      </div>
    </article>

    <article className="fc">
      <div className="fct">
        <span className="fcb">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4" />
          </svg>
        </span>
        <h3>It uses your own apps.</h3>
        <p>
          Palines reads your Gmail and Calendar, finds the thread you never
          answered, and drafts the reply in your voice.
        </p>
      </div>
      <div className="fcv" aria-hidden="true">
        <div className="blurbg">
          <i />
          <i />
        </div>
        <div className="dlg">
          <b>Connect your apps</b>
          <small>Pick what Palines can use. You can disconnect any time.</small>
          <div className="dr">
            <span className="dri">
              <GmailIcon />
            </span>
            <span className="drn">Gmail</span>
            <span className="drb">
              <i className="c1">Connect</i>
              <i className="c2">Connected</i>
            </span>
          </div>
          <div className="dr">
            <span className="dri">
              <GoogleCalendarIcon />
            </span>
            <span className="drn">Google Calendar</span>
            <span className="drb">
              <i className="c1">Connect</i>
              <i className="c2">Connected</i>
            </span>
          </div>
          <div className="dr">
            <span className="dri">
              <GoogleDriveIcon />
            </span>
            <span className="drn">Google Drive</span>
            <span className="drb">
              <i className="c1">Connect</i>
              <i className="c2">Connected</i>
            </span>
          </div>
          <div className="dbtn">
            <span>Cancel</span>
            <span className="dk">Done</span>
          </div>
        </div>
      </div>
    </article>

    <article className="fc">
      <div className="fct">
        <span className="fcb">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3>It asks, then acts.</h3>
        <p>
          Nothing goes out until you say so. You see the draft, approve it, and
          Palines sends it from its own computer.
        </p>
      </div>
      <div className="fcv" aria-hidden="true">
        <div className="apv">
          <span className="a1">Approve</span>
          <span className="a2">Approved</span>
        </div>
        <div className="sheet">
          <div className="tb">
            <span className="sel">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </div>
          <svg className="cur" viewBox="0 0 24 24" width="44" height="44">
            <path
              d="M4 2l15 9-6.5 1.5L9 19Z"
              fill="#111"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </article>

    <CapabilitiesGrid />
  </section>
);
