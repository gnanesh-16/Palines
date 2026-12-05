"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

interface OnboardingFlowProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onToast: (message: string) => void;
}

const TOTAL_STEPS = 6;

const nextButtonLabel = (
  installState: "idle" | "installing" | "installed",
  step: number
): string => {
  if (installState === "installing") {
    return "Installing...";
  }
  if (installState === "installed") {
    return "Installed";
  }
  return step === TOTAL_STEPS ? "Install" : "Next";
};

export const OnboardingFlow = ({
  open,
  onClose,
  onToast,
}: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [diagnostics, setDiagnostics] = useState(true);
  const [historySource, setHistorySource] = useState<"chatgpt" | "claude">(
    "chatgpt"
  );
  const [subscription, setSubscription] = useState<
    "palines" | "openai" | "anthropic" | "google"
  >("palines");
  const [showMoreSubs, setShowMoreSubs] = useState(false);
  const [installState, setInstallState] = useState<
    "idle" | "installing" | "installed"
  >("idle");
  const containerRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const installTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      for (const timer of installTimers.current) {
        clearTimeout(timer);
      }
    },
    []
  );

  const goToStep = useCallback((next: number) => {
    setStep(next);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, []);

  const runInstall = useCallback(() => {
    if (installState !== "idle") {
      return;
    }
    setInstallState("installing");
    const t1 = setTimeout(() => {
      setInstallState("installed");
      onToast("Palines CLI installed (demo)");
      const t2 = setTimeout(() => {
        setInstallState("idle");
        onClose();
      }, 500);
      installTimers.current.push(t2);
    }, 1300);
    installTimers.current.push(t1);
  }, [installState, onClose, onToast]);

  const handleNext = useCallback(() => {
    if (step === TOTAL_STEPS) {
      runInstall();
      return;
    }
    goToStep(step + 1);
  }, [goToStep, runInstall, step]);

  const handleEmailContinue = () => {
    if (!/^\S+@\S+\.\S+$/u.test(email.trim())) {
      setEmailError(true);
      emailRef.current?.focus();
      return;
    }
    setEmailError(false);
    goToStep(2);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (
        event.key === "Enter" &&
        step > 1 &&
        document.activeElement !== emailRef.current
      ) {
        event.preventDefault();
        handleNext();
      }
    };
    if (open) {
      document.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, step, handleNext, onClose]);

  const installLabel = nextButtonLabel(installState, step);

  return (
    <div
      className="onb"
      id="onb"
      ref={containerRef}
      hidden={!open}
      aria-label="Palines onboarding"
    >
      <section
        className={step === 1 ? "onb-scr onb1 on" : "onb-scr onb1"}
        id="onbS1"
      >
        <div className="onb1-l">
          <div className="onb1-top">
            <div className="onb1-logo">
              <span className="onb1-mark">P</span>
              <span>Palines</span>
            </div>
            <Link className="onb1-back" href="/">
              Back to site
            </Link>
          </div>
          <h1>
            The personal agent
            <br />
            that asks first.
          </h1>
          <div className="onb1-form">
            <input
              ref={emailRef}
              id="onbEmail"
              type="email"
              placeholder="e.g. name@example.com"
              aria-label="Email address"
              className={emailError ? "bad" : undefined}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (emailError) {
                  setEmailError(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleEmailContinue();
                }
              }}
            />
            {emailError && (
              <div className="onb1-err" id="onbEmailErr" role="alert">
                Enter a valid email to continue
              </div>
            )}
            <button
              type="button"
              className="onb1-cont"
              id="onbCont"
              onClick={handleEmailContinue}
            >
              Continue
            </button>
            <button
              type="button"
              className="onb1-goog"
              id="onbGoog"
              onClick={() => {
                onToast("Demo: Google sign-in is skipped");
                goToStep(2);
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
                />
              </svg>
              Continue with Google
            </button>
            <button type="button" className="onb1-skip" onClick={onClose}>
              Skip to workspace
            </button>
          </div>
        </div>
        <div className="onb1-r" aria-hidden="true">
          <div className="onb1-mock">
            <div className="mk-side">
              <span className="mk-dot" />
              <i />
              <i />
              <i />
            </div>
            <div className="mk-main">
              <div className="mk-hi">What shall we think through?</div>
              <div className="mk-bub a">Chase the Acme invoice</div>
              <div className="mk-bub b">
                Drafted in your voice. Approve to send.
              </div>
              <div className="mk-comp">
                <span>How can I help you today?</span>
                <b />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={step === 2 ? "onb-scr onbStep on" : "onb-scr onbStep"}
        id="onbS2"
      >
        <div className="onb-gly lite">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#17171a"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3l1.9 5.7 5.7 1.9-5.7 1.9L12 18.2l-1.9-5.7-5.7-1.9 5.7-1.9z" />
          </svg>
        </div>
        <h1>Here&apos;s how Palines works</h1>
        <div className="onb-card">
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="13" height="13" rx="2" />
                <line x1="19.5" y1="8" x2="19.5" y2="14" />
                <line x1="16.5" y1="11" x2="22.5" y2="11" />
              </svg>
            </span>
            <div>
              <b>No setup to babysit</b>
              <span>Palines uses your apps and accounts directly</span>
            </div>
          </div>
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
            </span>
            <div>
              <b>It asks first</b>
              <span>Nothing sends, books or buys without your yes</span>
            </div>
          </div>
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="10" width="16" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <div>
              <b>End-to-end encryption</b>
              <span>Only your devices can unlock your data</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className={step === 3 ? "onb-scr onbStep on" : "onb-scr onbStep"}
        id="onbS3"
      >
        <div className="onb-gly lite">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#17171a"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="8" cy="15" r="4" />
            <path d="M10.9 12.1L20 3m-3 3l3 3" />
          </svg>
        </div>
        <h1>Your privacy comes first</h1>
        <div className="onb-card">
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <line x1="8" y1="20" x2="16" y2="20" />
                <line x1="12" y1="16" x2="12" y2="20" />
              </svg>
            </span>
            <div>
              <b>Your data stays on your machine</b>
              <span>Palines never shares it with AI providers</span>
            </div>
          </div>
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="15" r="4" />
                <path d="M10.9 12.1L20 3m-3 3l3 3" />
              </svg>
            </span>
            <div>
              <b>The AI never sees your passwords</b>
              <span>Palines fills them in directly, without exposing them</span>
            </div>
          </div>
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z" />
              </svg>
            </span>
            <div>
              <b>Blocks third-party ads and trackers</b>
              <span>You won&apos;t see them. They won&apos;t see you.</span>
            </div>
          </div>
        </div>
        <div className="onb-tglcard" id="onbTgl">
          <div>
            <b>Help improve Palines</b>
            <span>Share diagnostic reports and usage statistics</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={diagnostics}
            className={diagnostics ? "onb-tglsw on" : "onb-tglsw"}
            id="onbTglSw"
            aria-label="Toggle usage statistics"
            onClick={() => {
              setDiagnostics((v) => !v);
            }}
          >
            <i />
          </button>
        </div>
      </section>

      <section
        className={step === 4 ? "onb-scr onbStep on" : "onb-scr onbStep"}
        id="onbS4"
      >
        <div className="onb-gly">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8e8e96"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="4" ry="9" />
            <line x1="3.5" y1="12" x2="20.5" y2="12" />
          </svg>
        </div>
        <h1>Import your AI history</h1>
        <div className="onb-picks">
          <button
            type="button"
            className={historySource === "chatgpt" ? "onb-pick on" : "onb-pick"}
            aria-pressed={historySource === "chatgpt"}
            onClick={() => {
              setHistorySource("chatgpt");
            }}
          >
            <span className="onb-pcheck">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="onb-pimg" style={{ background: "#10a37f" }}>
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <circle cx="12" cy="5.4" r="3" />
                <circle cx="17.7" cy="9.3" r="3" />
                <circle cx="17.7" cy="14.7" r="3" />
                <circle cx="12" cy="18.6" r="3" />
                <circle cx="6.3" cy="14.7" r="3" />
                <circle cx="6.3" cy="9.3" r="3" />
              </svg>
            </span>
            <b>ChatGPT</b>
            <span className="onb-psub">Conversations and memory</span>
          </button>
          <button
            type="button"
            className={historySource === "claude" ? "onb-pick on" : "onb-pick"}
            aria-pressed={historySource === "claude"}
            onClick={() => {
              setHistorySource("claude");
            }}
          >
            <span className="onb-pcheck">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="onb-pimg" style={{ background: "#d97757" }}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
              </svg>
            </span>
            <b>Claude</b>
            <span className="onb-psub">Conversations and projects</span>
          </button>
        </div>
      </section>

      <section
        className={step === 5 ? "onb-scr onbStep on" : "onb-scr onbStep"}
        id="onbS5"
      >
        <div className="onb-gly">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8e8e96"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3l1.9 5.7 5.7 1.9-5.7 1.9L12 18.2l-1.9-5.7-5.7-1.9 5.7-1.9z" />
          </svg>
        </div>
        <h1>Connect your AI subscription</h1>
        <div className="onb-opts" id="onbOpts">
          <button
            type="button"
            className={subscription === "palines" ? "onb-opt on" : "onb-opt"}
            aria-pressed={subscription === "palines"}
            onClick={() => {
              setSubscription("palines");
            }}
          >
            <span
              className="onb-otile"
              style={{ background: "#f4f3f1", color: "#17171a" }}
            >
              P
            </span>
            <span className="onb-otxt">
              <b>
                Palines <em className="onb-rec">Recommended</em>
              </b>
              <span>Use Claude and GPT frontier models together</span>
            </span>
            <span className="onb-ocheck">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          </button>
          <div className="onb-more" id="onbMore" hidden={!showMoreSubs}>
            <button
              type="button"
              className={subscription === "openai" ? "onb-opt on" : "onb-opt"}
              aria-pressed={subscription === "openai"}
              onClick={() => {
                setSubscription("openai");
              }}
            >
              <span className="onb-otile" style={{ background: "#10a37f" }}>
                G
              </span>
              <span className="onb-otxt">
                <b>OpenAI</b>
                <span>Use your own API key</span>
              </span>
              <span className="onb-ocheck">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              className={
                subscription === "anthropic" ? "onb-opt on" : "onb-opt"
              }
              aria-pressed={subscription === "anthropic"}
              onClick={() => {
                setSubscription("anthropic");
              }}
            >
              <span className="onb-otile" style={{ background: "#d97757" }}>
                A
              </span>
              <span className="onb-otxt">
                <b>Anthropic</b>
                <span>Use your own API key</span>
              </span>
              <span className="onb-ocheck">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              className={subscription === "google" ? "onb-opt on" : "onb-opt"}
              aria-pressed={subscription === "google"}
              onClick={() => {
                setSubscription("google");
              }}
            >
              <span className="onb-otile" style={{ background: "#4285f4" }}>
                G
              </span>
              <span className="onb-otxt">
                <b>Google</b>
                <span>Use your own API key</span>
              </span>
              <span className="onb-ocheck">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </button>
          </div>
        </div>
        <button
          type="button"
          className="onb-morelink"
          id="onbMoreLink"
          onClick={() => {
            setShowMoreSubs((v) => !v);
          }}
        >
          {showMoreSubs ? "Show fewer options" : "Show more options"}
        </button>
      </section>

      <section
        className={step === 6 ? "onb-scr onbStep on" : "onb-scr onbStep"}
        id="onbS6"
      >
        <div className="onb-gly">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8e8e96"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        </div>
        <h1>Let your agents use Palines</h1>
        <div className="onb-card">
          <div className="onb-row">
            <span
              className="onb-ric"
              style={{ background: "#10a37f", color: "#fff" }}
            >
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <circle cx="12" cy="5.4" r="2.6" />
                <circle cx="17.7" cy="9.3" r="2.6" />
                <circle cx="17.7" cy="14.7" r="2.6" />
                <circle cx="12" cy="18.6" r="2.6" />
                <circle cx="6.3" cy="14.7" r="2.6" />
                <circle cx="6.3" cy="9.3" r="2.6" />
              </svg>
            </span>
            <div>
              <b>ChatGPT</b>
              <span>Found in ~/.codex</span>
            </div>
          </div>
          <div className="onb-row">
            <span
              className="onb-ric"
              style={{ background: "#d97757", color: "#fff" }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" />
              </svg>
            </span>
            <div>
              <b>Claude Code</b>
              <span>Found in ~/.claude</span>
            </div>
          </div>
          <div className="onb-row">
            <span className="onb-ric">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            </span>
            <div>
              <b>OpenCode</b>
              <span>Found in ~/.config/opencode</span>
            </div>
          </div>
        </div>
        <p className="onb-note">
          Installs Palines CLI and the <code>/palines</code> skill for these
          agents.
        </p>
      </section>

      <div className="onb-bar" id="onbBar" hidden={step === 1}>
        <button
          type="button"
          className="onb-back"
          id="onbBack"
          style={{ visibility: step === 2 ? "hidden" : "visible" }}
          onClick={() => {
            if (step > 2) {
              goToStep(step - 1);
            }
          }}
        >
          Back
        </button>
        <div className="onb-dots" id="onbDots">
          {[2, 3, 4, 5, 6].map((idx) => (
            <span key={idx} className={idx === step ? "on" : undefined} />
          ))}
        </div>
        <div className="onb-bar-r">
          <button
            type="button"
            className="onb-skip2"
            id="onbSkipB"
            hidden={!(step === 4 || step === 6)}
            onClick={() => {
              if (step === TOTAL_STEPS) {
                onClose();
              } else {
                goToStep(step + 1);
              }
            }}
          >
            Skip
          </button>
          <button
            type="button"
            className="onb-next"
            id="onbNext"
            disabled={installState !== "idle"}
            onClick={handleNext}
          >
            <span>{installLabel}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 10 4 15 9 20" />
              <path d="M20 4v7a4 4 0 0 1-4 4H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
