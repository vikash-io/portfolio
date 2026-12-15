"use client";

import { lazy, Suspense, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, AlertCircle, CheckCircle2, Send } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const syncFieldAria = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const isInvalid = el.matches(":user-invalid");
    el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    const errorId = el.dataset.error;
    if (errorId) {
      const baseIds = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (isInvalid) baseIds.push(errorId);
      if (baseIds.length > 0) el.setAttribute("aria-describedby", baseIds.join(" "));
      else el.removeAttribute("aria-describedby");
    }
    setFieldErrors((prev) => ({ ...prev, [el.id]: isInvalid }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
        .forEach((el) => syncFieldAria(el));
      const firstInvalid = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      subject: String(data.get("subject") || ""),
      message: String(data.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("success");
        setAnnouncement("Message received. Thank you for reaching out.");
        form.reset();
        setFieldErrors({});
        return;
      }
      throw new Error("Server rejected request");
    } catch {
      // Fallback: open mailto cleanly so the user's message is never lost
      const subject = encodeURIComponent(payload.subject || `Portfolio Inquiry from ${payload.name}`);
      const body = encodeURIComponent(`From: ${payload.name} (${payload.email})\n\n${payload.message}`);
      window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
      setStatus("error");
      const msg = "Could not reach API; opened your email client as a fallback.";
      setErrorMessage(msg);
      setAnnouncement(msg);
    }
  };

  return (
    <section className="bg-[#0c0d10] px-6 pt-16 pb-28 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
              Contact · {IDENTITY.location}
            </p>
            <h1 className="mt-5 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.06]">
              Let&apos;s collaborate on{" "}
              <span className="font-editorial italic font-normal text-[#e09f3e]">
                ambitious systems
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Open to AI engineering collaborations, full-stack product builds, and internship
              conversations.
            </p>

            <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8 text-sm">
              <a
                href={`mailto:${IDENTITY.email}`}
                className="border-b border-white/30 pb-1 text-white/90 hover:border-white"
              >
                {IDENTITY.email}
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/75 hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/75 hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <Suspense fallback={<div className="h-72 rounded-3xl bg-[#14161b]" />}>
              <StudioSceneCanvas
                kind="contact"
                className="h-72 w-full sm:h-80"
                interactiveHint="Horizon Aperture"
              />
            </Suspense>
          </div>
        </div>

        {/* Editorial Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-16 rounded-3xl border border-white/12 bg-[#12141a] p-6 sm:p-10"
        >
          <div aria-live="polite" className="visually-hidden">
            {announcement}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="studio-name" className="block text-xs font-medium text-white/85">
                Name
              </label>
              <span id="studio-name-hint" className="mt-1 block text-xs text-white/45">
                Your full name
              </span>
              <input
                id="studio-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                aria-invalid="false"
                aria-describedby="studio-name-hint"
                data-error="studio-name-error"
                onBlur={(e) => syncFieldAria(e.currentTarget)}
                onInput={(e) => {
                  if (fieldErrors["studio-name"]) syncFieldAria(e.currentTarget);
                }}
                placeholder="Alex Rivera"
                className="studio-input mt-2 w-full rounded-xl border border-white/15 bg-[#0c0d10] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4c6ef5] focus:outline-none"
              />
              <div
                id="studio-name-error"
                className="studio-error-msg mt-2 items-center gap-1.5 text-xs text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Please enter your name (at least 2 characters).</span>
              </div>
            </div>

            <div>
              <label htmlFor="studio-email" className="block text-xs font-medium text-white/85">
                Email
              </label>
              <span id="studio-email-hint" className="mt-1 block text-xs text-white/45">
                Format: you@example.com
              </span>
              <input
                id="studio-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-invalid="false"
                aria-describedby="studio-email-hint"
                data-error="studio-email-error"
                onBlur={(e) => syncFieldAria(e.currentTarget)}
                onInput={(e) => {
                  if (fieldErrors["studio-email"]) syncFieldAria(e.currentTarget);
                }}
                placeholder="you@example.com"
                className="studio-input mt-2 w-full rounded-xl border border-white/15 bg-[#0c0d10] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4c6ef5] focus:outline-none"
              />
              <div
                id="studio-email-error"
                className="studio-error-msg mt-2 items-center gap-1.5 text-xs text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Enter an email address in the format you@example.com.</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="studio-subject" className="block text-xs font-medium text-white/85">
              Subject <span className="text-white/40">(optional)</span>
            </label>
            <input
              id="studio-subject"
              name="subject"
              type="text"
              aria-invalid="false"
              placeholder="Project collaboration or engineering role"
              className="studio-input mt-2 w-full rounded-xl border border-white/15 bg-[#0c0d10] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4c6ef5] focus:outline-none"
            />
          </div>

          <div className="mt-6">
            <label htmlFor="studio-message" className="block text-xs font-medium text-white/85">
              Message
            </label>
            <span id="studio-message-hint" className="mt-1 block text-xs text-white/45">
              Minimum 10 characters
            </span>
            <textarea
              id="studio-message"
              name="message"
              rows={4}
              required
              minLength={10}
              aria-invalid="false"
              aria-describedby="studio-message-hint"
              data-error="studio-message-error"
              onBlur={(e) => syncFieldAria(e.currentTarget)}
              onInput={(e) => {
                if (fieldErrors["studio-message"]) syncFieldAria(e.currentTarget);
              }}
              placeholder="Tell me about what you are building..."
              className="studio-input mt-2 w-full rounded-xl border border-white/15 bg-[#0c0d10] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4c6ef5] focus:outline-none"
            />
            <div
              id="studio-message-error"
              className="studio-error-msg mt-2 items-center gap-1.5 text-xs text-rose-400"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Please enter a message of at least 10 characters.</span>
            </div>
          </div>

          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="mt-5 flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {status === "success" && (
            <div
              role="status"
              className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Message received! Thank you for reaching out.</span>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ed] px-7 py-3 text-sm font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
