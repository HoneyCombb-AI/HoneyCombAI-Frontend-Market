"use client";

import { FormEvent, useState, type ReactNode } from "react";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

const EMPTY: Fields = { name: "", company: "", email: "", phone: "", message: "" };

export function DemoForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [opened, setOpened] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Fields> = {};
    if (fields.name.trim().length < 2) next.name = "Enter your name.";
    if (fields.company.trim().length < 2) next.company = "Enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email.";
    if (fields.phone.trim().length < 6) next.phone = "Enter a phone number.";
    if (fields.message.trim().length < 8) next.message = "Tell us what you want to see. A sentence is enough.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setOpened(false);
      return;
    }

    const body = [
      `Name: ${fields.name.trim()}`,
      `Company: ${fields.company.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      "",
      fields.message.trim(),
    ].join("\n");

    const href = `mailto:ankush@honeycombai.in?cc=${encodeURIComponent("shahzad@honeycombai.in")}&subject=${encodeURIComponent("Demo request — Honeycomb")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <Field label="Name" error={errors.name}>
        <input
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Company" error={errors.company}>
        <input
          name="company"
          autoComplete="organization"
          value={fields.company}
          onChange={(event) => update("company", event.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Email" error={errors.email}>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Phone" error={errors.phone}>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={(event) => update("phone", event.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Message" error={errors.message}>
        <textarea
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          className={inputClass}
        />
      </Field>
      <button
        type="submit"
        className="rounded-full bg-[#ff9d00] px-5 py-3 text-[15px] font-semibold text-[#1a1206] hover:bg-[#f09400]"
      >
        Request a demo
      </button>
      {opened && (
        <p className="text-[14px] leading-relaxed text-[#3d362e]" role="status">
          Your email app should open with this request addressed to ankush@honeycombai.in, copied to shahzad@honeycombai.in.
        </p>
      )}
      <p className="text-[14px] text-[#3d362e]">
        Or email us at{" "}
        <a className="font-semibold text-[#17140f] underline decoration-[#e7e0d6] underline-offset-4" href="mailto:ankush@honeycombai.in">
          ankush@honeycombai.in
        </a>
      </p>
    </form>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[#e4ddd2] bg-white px-3 py-2.5 text-[15px] text-[#17140f] outline-none focus-visible:border-[#ff9d00]";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-[14px] font-semibold text-[#17140f]">
      {label}
      {children}
      {error && <span className="mt-1 block text-[13px] font-medium text-[#8a2b12]">{error}</span>}
    </label>
  );
}
