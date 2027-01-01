"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Check, Clipboard, LoaderCircle } from "lucide-react";

type Status = "idle" | "working" | "success" | "error";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  const whatsappUrl = useMemo(() => {
    if (!whatsappNumber) return "";
    const text = encodeURIComponent("Hello LINKUP Digital Solutions, I would like to discuss a project.");
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  }, [whatsappNumber]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("working");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const enquiry = [
      "New enquiry for LINKUP Digital Solutions",
      "",
      `Name: ${String(form.get("name") ?? "")}`,
      `Email: ${String(form.get("email") ?? "")}`,
      `Project requirements: ${String(form.get("requirements") ?? "")}`,
      `Budget: ${String(form.get("budget") ?? "Not specified")}`,
      `Target deadline: ${String(form.get("deadline") ?? "Not specified")}`,
    ].join("\n");

    try {
      if (contactEmail) {
        const subject = encodeURIComponent("New website enquiry — LINKUP Digital Solutions");
        const body = encodeURIComponent(enquiry);
        window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        setMessage("Your email app should open with the enquiry details ready. Review and send the message there.");
      } else {
        await navigator.clipboard.writeText(enquiry);
        setMessage("Enquiry copied. Paste it into your email or WhatsApp app to send it.");
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("We couldn’t open your email app or copy the enquiry. Please try again, or use the contact details supplied by LINKUP.");
    }
  }

  return (
    <div className="contact-form-card">
      <div className="form-heading">
        <div><span className="eyebrow">PROJECT ENQUIRY</span><h3>Tell us what you&apos;re building.</h3></div>
        <span className="form-step">01 <i>/</i> 01</span>
      </div>
      <form onSubmit={handleSubmit} aria-busy={status === "working"}>
        <div className="form-grid">
          <label className="form-field"><span>Your name</span><input name="name" autoComplete="name" placeholder="Name" required /></label>
          <label className="form-field"><span>Work email</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
          <label className="form-field form-field-wide"><span>Project requirements</span><textarea name="requirements" rows={4} placeholder="A little about the goal, audience and what you need." required /></label>
          <label className="form-field"><span>Estimated budget &amp; currency</span><input name="budget" inputMode="text" placeholder="Share a range and currency" /></label>
          <label className="form-field"><span>Target deadline</span><select name="deadline" defaultValue=""><option value="">Choose timing</option><option>As soon as possible</option><option>Within 1 month</option><option>Within 2–3 months</option><option>Flexible</option></select></label>
        </div>
        <div className="form-footer">
          <p className="form-privacy">Your project details stay private and are only used to respond to this enquiry.</p>
          <button className="button button-dark form-submit" type="submit" disabled={status === "working"}>
            {status === "working" ? <LoaderCircle size={16} className="spin" /> : status === "success" ? <Check size={16} /> : contactEmail ? <ArrowUpRight size={16} /> : <Clipboard size={15} />}
            {status === "working" ? "Preparing…" : status === "success" ? "Ready" : contactEmail ? "Send enquiry" : "Copy enquiry"}
          </button>
        </div>
        <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
        {!contactEmail && <p className="form-config-note">The email recipient is not configured yet, so this form copies a ready-to-send enquiry instead of pretending it was delivered.</p>}
      </form>
      {whatsappUrl ? <a className="whatsapp-inline" href={whatsappUrl} target="_blank" rel="noreferrer">Prefer WhatsApp? Start a chat <ArrowUpRight size={15} /></a> : <p className="contact-config-note">WhatsApp chat will appear here once LINKUP&apos;s business number is configured.</p>}
    </div>
  );
}
