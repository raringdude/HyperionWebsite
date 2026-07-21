"use client";

import { useState } from "react";
import Reveal from "./Reveal";

// Web3Forms access keys are public by design (client-side form key);
// env var allows overriding per environment without a code change.
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
  "fc69c8aa-57e6-401c-9a6e-fc81000ee422";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Website inquiry from ${form.firstName} ${form.lastName}`.trim(),
          from_name: "Hyperion Website",
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-mist/60 outline-none transition focus:border-gold/60 focus:bg-white/[0.06]";

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 bg-navy-abyss py-24 md:py-32"
    >
      <div className="absolute left-1/2 bottom-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-navy-light/30 blur-[140px]" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
                Let&apos;s make your property{" "}
                <span className="text-gold-grad">perform.</span>
              </h2>
              <p className="mt-6 max-w-md text-mist">
                Whether you want a stress-free management experience or help
                finding your next deal — we&apos;d love to talk.
              </p>
              <div className="mt-8 flex flex-col gap-4">
                <a
                  href="mailto:info@hyperionrg.com"
                  className="inline-flex items-center gap-3 text-lg font-semibold text-gold-light transition hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 stroke-current"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18v12H3z M3 7l9 6 9-6" />
                  </svg>
                  info@hyperionrg.com
                </a>
                <a
                  href="https://www.linkedin.com/company/hyperion-residential/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-lg font-semibold text-gold-light transition hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.31h4.52V23H.24V8.31zM8.34 8.31h4.33v2h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.51v-7.11c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.73 1.85-2.73 3.76V23H8.34V8.31z" />
                  </svg>
                  Follow us on LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form onSubmit={handleSubmit} className="glass p-7 md:p-9">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="First name *"
                  value={form.firstName}
                  onChange={set("firstName")}
                  className={inputCls}
                />
                <input
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={set("lastName")}
                  className={inputCls}
                />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={set("email")}
                  className={inputCls}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={set("phone")}
                  className={inputCls}
                />
              </div>
              <textarea
                rows={5}
                placeholder="How can we assist you?"
                value={form.message}
                onChange={set("message")}
                className={`${inputCls} mt-4 resize-none`}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-gold mt-6 w-full disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "success" && (
                <p className="mt-4 text-center text-sm text-gold-light" role="status">
                  Thanks — your message is on its way. We&apos;ll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 text-center text-sm text-red-400" role="alert">
                  Something went wrong sending your message. Please email us
                  directly at{" "}
                  <a href="mailto:info@hyperionrg.com" className="underline">
                    info@hyperionrg.com
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
