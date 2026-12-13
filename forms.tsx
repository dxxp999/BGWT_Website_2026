import React, { useState, useRef } from "react";
import { services, email, phone, track } from "./data";
const questions = [
  "What kind of business do you run?",
  "What is your biggest challenge?",
  "What is your primary objective?",
  "What is your monthly marketing budget?",
];
const options = [
  "F&B|Retail|E-commerce|B2B|Services|Other",
  "Low visibility|Inconsistent content|Poor lead generation|Low conversions|Weak branding|Digital operations",
  "More customers|More qualified leads|More sales|Brand awareness|Better digital systems",
  "Under ₹10,000|₹10,000–₹25,000|₹25,000–₹50,000|₹50,000+|Not sure",
].map((x) => x.split("|"));
const recommend = (a: number[]) =>
  [...new Set([[0, 0, 1, 1, 3, 2][a[1]], [1, 1, 1, 0, 2][a[2]]])].map(
    (i) => services[i][0],
  );
export function Quiz() {
  const [a, set] = useState<number[]>([]),
    [i, go] = useState(0),
    ref = useRef<HTMLHeadingElement>(null);
  function move(n: number) {
    go(n);
    requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }));
  }
  return (
    <section className="split" id="diagnostic">
      <div>
        <small>06 / Marketing diagnostic</small>
        <h2>What’s holding your brand back?</h2>
      </div>
      <div className="panel">
        <progress value={Math.min(i + 1, 4)} max="4" />
        <small>
          {i < 4 ? "Question " + (i + 1) + " / 4" : "Your starting point"}
        </small>
        <h3 tabIndex={-1} ref={ref}>
          {questions[i] || recommend(a).join(" + ")}
        </h3>
        {i < 4 ? (
          <div key={i} className="options">
            {options[i].map((o, j) => (
              <button
                key={o}
                aria-pressed={a[i] === j}
                onClick={() => {
                  set([...a.slice(0, i), j, ...a.slice(i + 1)]);
                  move(i + 1);
                  if (i === 3) track("diagnostic_complete");
                }}
              >
                {o}
              </button>
            ))}
          </div>
        ) : (
          <>
            <p>
              For your {options[0][a[0]]} business, your main challenge is{" "}
              {options[1][a[1]].toLowerCase()}.
            </p>
            <ol className="list-decimal pl-5">
              <li>
                {
                  [
                    "Film one customer question and share the answer.",
                    "Build a weekly calendar around three customer questions.",
                    "Add a qualifying question to your lead form.",
                    "Test your checkout or booking flow on mobile.",
                    "Align your profile, landing page and ad styling.",
                    "Map each handoff from enquiry to follow-up.",
                  ][a[1]]
                }
              </li>
              <li>
                Track{" "}
                {
                  [
                    "new customer enquiries",
                    "leads that match your ideal buyer",
                    "completed purchases",
                    "branded searches",
                    "time to first response",
                  ][a[2]]
                }{" "}
                each week.
              </li>
              <li>
                {
                  [
                    "Focus on one organic channel first.",
                    "Test one offer on a single channel.",
                    "Compare two creative directions with equal budgets.",
                    "Reserve part of the budget for new audience tests.",
                    "Set a spending limit before testing ads.",
                  ][a[3]]
                }
              </li>
            </ol>
            <p>These suggestions are a starting point, not an audit.</p>
            <a className="cta" href={"/contact#plan=" + a.join("")}>
              Discuss my growth plan →
            </a>
          </>
        )}
        <div className="flex gap-6 mt-5">
          {i > 0 && <button onClick={() => move(i - 1)}>← Back</button>}
          {i > 0 && (
            <button
              onClick={() => {
                move(0);
                set([]);
              }}
            >
              Restart
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  const [step, go] = useState(0),
    [status, msg] = useState(""),
    [busy, wait] = useState(false),
    [v, set] = useState<Record<string, string>>({}),
    [error, err] = useState("");
  React.useEffect(() => {
    const h = location.hash.slice(1);
    if (/^plan=[0-5][0-5][0-4][0-4]$/.test(h)) {
      const a = h.slice(5).split("").map(Number);
      set({
        BusinessType: options[0][a[0]],
        Details: options[1][a[1]],
        Objectives: options[2][a[2]],
        Budget: options[3][a[3]],
        Services: recommend(a).join(", "),
      });
    } else {
      const s = services.find((x) => x[1] === h);
      if (s) set({ Services: s[0] });
    }
    track("contact_start");
  }, []);
  const preview = import.meta.env.VITE_STATIC_PREVIEW === "true";
  function field(
    k: string,
    label: string,
    type = "text",
    choices?: string[],
    required = true,
  ) {
    const props = {
      name: k,
      required,
      maxLength: type === "area" ? 5000 : 500,
      value: v[k] || "",
      onChange: (e: any) => {
        set({ ...v, [k]: e.target.value });
        msg("");

        err("");
      },
      onInvalid: (e: any) => err(k + " — " + e.target.validationMessage),
    };
    return (
      <label>
        {label}
        {required ? "" : " (optional)"}
        {choices ? (
          <select {...props}>
            <option value="">Choose one</option>
            {choices.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        ) : type === "area" ? (
          <textarea {...props} rows={3} />
        ) : (
          <input
            {...props}
            pattern={
              type === "tel"
                ? "[+0-9 ]{7,20}"
                : type === "text"
                  ? ".*\\S.*"
                  : undefined
            }
            type={type}
          />
        )}
      </label>
    );
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    err("");
    if (step === 0) {
      go(1);
      requestAnimationFrame(() =>
        document.querySelector<HTMLInputElement>("[name=Services]")?.focus(),
      );
      return;
    }
    if (!v.Services?.trim() || !v.Details?.trim() || !v.Objectives?.trim()) {
      err("Please describe your services, goals and project.");
      return;
    }
    if (busy || status || preview) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 16000);
    wait(true);
    try {
      const r = await fetch("/api/enquiry", {
        signal: controller.signal,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(v),
      });
      if (r.status === 400) {
        err(
          "Please check your email, phone number and project details, then retry.",
        );
        return;
      }
      const response = await r.json().catch(() => null);
      if (r.status !== 201 || response?.ok !== true) {
        const code =
          typeof response?.code === "string" &&
          /^[A-Z_]{3,25}$/.test(response.code)
            ? response.code
            : "HTTP_" + r.status;
        err(
          "We couldn’t confirm your enquiry. Your entries are still here. Please call " +
            phone +
            " if you need help. (" +
            code +
            ")",
        );
        return;
      }
      msg("Thanks! We’ve received your enquiry.");
      track("inquiry_sent");
    } catch {
      err(
        "We couldn’t confirm your submission. Your details are still here. Please try again or call " +
          phone +
          ".",
      );
    } finally {
      clearTimeout(timer);
      wait(false);
    }
  }
  return (
    <section className="split">
      <div>
        <small>Contact / Guwahati, Assam</small>
        <h1>Tell us what you’re building.</h1>
        <p>
          <a href={"mailto:" + email}>{email} →</a>
          <br />
          <a href="tel:+919282989699">{phone} →</a>
        </p>
      </div>
      <form
        className="panel enquiryPanel"
        method="post"
        action="/api/enquiry"
        onSubmit={submit}
      >
        {preview && (
          <p>
            This preview doesn’t accept enquiries. You can explore both steps
            without submitting your details.
          </p>
        )}
        {!status && (
          <>
            <fieldset className="enquiryFields" disabled={busy}>
              <small>{step ? "02 / Project" : "01 / Your details"}</small>
              {!step ? (
                <>
                  {field("Name", "Full name")}
                  {field("Brand", "Business or brand name")}
                  {field("Email", "Email", "email")}
                  {field("Preference", "Preferred contact method", "text", [
                    "Email",
                    "Phone",
                  ])}
                  {field(
                    "Phone",
                    "Phone number",
                    "tel",
                    undefined,
                    v.Preference === "Phone",
                  )}
                  {field(
                    "Website",
                    "Website or social URL",
                    "url",
                    undefined,
                    false,
                  )}
                </>
              ) : (
                <>
                  {v.BusinessType && field("BusinessType", "Business type")}
                  {field("Services", "Services required")}
                  <div className="options">
                    {services.map(([x]) => {
                      const a = v.Services?.split(", ").filter(Boolean) || [];
                      return (
                        <button
                          key={x}
                          type="button"
                          aria-pressed={a.includes(x)}
                          onClick={() => {
                            err("");
                            set({
                              ...v,
                              Services: (a.includes(x)
                                ? a.filter((y) => y !== x)
                                : [...a, x]
                              ).join(", "),
                            });

                            msg("");
                          }}
                        >
                          {x}
                        </button>
                      );
                    })}
                  </div>
                  {field("Objectives", "Business objectives")}
                  {field("Budget", "Monthly budget", "text", options[3])}
                  {field("Details", "Project details", "area")}
                  <p className="enquiryPrivacy">
                    We’ll use these details to discuss your project.{" "}
                    <a
                      className="underline"
                      href="/privacy"
                      target="_blank"
                      rel="noopener"
                    >
                      Privacy policy
                    </a>
                  </p>
                  <button
                    type="button"
                    className="mr-5"
                    onClick={() => {
                      go(0);
                      err("");

                      msg("");
                    }}
                  >
                    ← Back
                  </button>
                </>
              )}
              <button
                type="submit"
                className="cta"
                disabled={busy || (preview && step === 1)}
              >
                {step ? (busy ? "Submitting…" : "Submit enquiry") : "Next →"}
              </button>
            </fieldset>
            <div role="alert">{error}</div>
          </>
        )}
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
