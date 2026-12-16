"use client";

import { useEffect, useState } from "react";
import { web3formsKey } from "@/config/site";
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
  const [page, setPage] = useState({ redirect: "", sent: false });

  useEffect(() => {
    setPage({
      redirect: `${window.location.origin}/?sent=1#talk`,
      sent: new URLSearchParams(window.location.search).get("sent") === "1",
    });
  }, []);

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      className="flex flex-col gap-[clamp(14px,3.2svh,40px)]"
    >
      <input type="hidden" name="access_key" value={web3formsKey} />
      <input type="hidden" name="subject" value="feedback" />
      <input type="hidden" name="redirect" value={page.redirect} />
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <Field label={contact.fields.name} name="name" />
      <div className="flex gap-8 max-[600px]:flex-col max-[600px]:gap-[clamp(14px,3.2svh,40px)]">
        <Field label={contact.fields.email} name="email" type="email" />
        <Field label={contact.fields.phone} name="phone" type="tel" required={false} />
      </div>
      <Field label={contact.fields.message} name="message" multiline />
      <div className="flex items-center justify-end gap-5">
        <span role="status" className="min-w-0 break-words text-sm text-[#c9d2d4]">
          {page.sent && contact.success}
        </span>
        <button
          type="submit"
          disabled={!page.redirect}
          aria-label={contact.submit}
          className="flex h-[clamp(56px,8svh,72px)] w-[clamp(56px,8svh,72px)] shrink-0 items-center justify-center rounded-full bg-lime transition-transform duration-200 hover:scale-110"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0b1b1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h16m-6-6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
