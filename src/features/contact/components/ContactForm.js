"use client";

import { useState } from "react";
import { contactFormEmail, siteConfig } from "@/config/site";
import { contact } from "../data/contact.content";

function Field({ label, name, type = "text", required = true, multiline = false }) {
  const base =
    "mt-3 block w-full border-0 border-b border-white/35 bg-transparent py-2 text-base text-white outline-none transition-colors focus:border-lime";
  return (
    <label className="block w-full">
      <span className="flex justify-between text-[11px] uppercase tracking-[2px] text-[#c9d2d4]">
        <span>{label}</span>
        <span aria-hidden="true">*</span>
      </span>
      {multiline ? (
        <textarea name={name} required={required} rows={2} className={`${base} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} className={base} />
      )}
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending" || status === "waiting";
  const showFallback = ["error", "unconfirmed", "activation"].includes(status);

  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    // Form encoding lets the browser send the POST without a separate CORS preflight.
    const fields = new URLSearchParams(new FormData(form));
    fields.set("_subject", "feedback");
    const controller = new AbortController();
    const waiting = setTimeout(() => setStatus("waiting"), 12000);
    const timeout = setTimeout(() => controller.abort(), 120000);
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactFormEmail}`, {
        method: "POST",
        signal: controller.signal,
        headers: { Accept: "application/json" },
        body: fields,
      });
      const { success, message } = await response.json();
      if (/activat(?:e|ion)/i.test(message)) {
        setStatus("activation");
        return;
      }
      if (!response.ok || (success !== true && success !== "true")) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      // The provider may have accepted the POST even if its response was lost.
      setStatus("unconfirmed");
    } finally {
      clearTimeout(waiting);
      clearTimeout(timeout);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-[clamp(14px,3.2svh,40px)]">
      <input type="text" name="_honey" className="hidden" autoComplete="off" tabIndex={-1} />
      <Field label={contact.fields.name} name="name" />
      <div className="flex gap-8 max-[600px]:flex-col max-[600px]:gap-[clamp(14px,3.2svh,40px)]">
        <Field label={contact.fields.email} name="email" type="email" />
        <Field label={contact.fields.phone} name="phone" type="tel" required={false} />
      </div>
      <Field label={contact.fields.message} name="message" multiline />
      <div className="flex items-center justify-end gap-5">
        <span role="status" className="min-w-0 break-words text-sm text-[#c9d2d4]">
          {sending && contact[status]}
          {status === "success" && contact.success}
          {showFallback && (
            <>
              {contact[status]}{" "}
              <a href={siteConfig.feedbackMailto} className="text-lime underline">{siteConfig.email}</a>
            </>
          )}
        </span>
        <button
          type="submit"
          disabled={sending}
          aria-label={contact.submit}
          className="flex h-[clamp(56px,8svh,72px)] w-[clamp(56px,8svh,72px)] shrink-0 items-center justify-center rounded-full bg-lime transition-transform duration-200 hover:scale-110 disabled:cursor-wait disabled:opacity-60"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0b1b1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h16m-6-6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
