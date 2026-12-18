"use client";

import { useActionState, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { submitEnquiry } from "@/actions/enquiry";
import { ArrowIcon, ChevronIcon } from "@/components/ui/Icons";

const initial = { status: "idle", errors: {}, values: {} };

export default function EnquiryForm({ options = [], defaultService = "" }) {
    const [key, setKey] = useState(0);
    return <FormInner key={key} options={options} defaultService={defaultService} onReset={() => setKey((k) => k + 1)} />;
  }
  
  function FormInner({ options, defaultService, onReset }) {
  const t = useTranslations("Form");
  const locale = useLocale();
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const v = state.values || {};
  const err = (k) => (state.errors?.[k] ? t(`errors.${state.errors[k]}`) : null);

  if (state.status === "success") {
    return (
      <div role="status" className="py-10 text-center">
        <p className="text-display">{t("successTitle")}</p>
        <p className="measure mx-auto mt-4 text-muted">{t("successText")}</p>
        <button type="button" onClick={onReset} className="mt-8 min-h-12 border border-ink/30 px-6 text-sm hover:bg-ink hover:text-paper">
          {t("again")}
        </button>
      </div>
    );
  }

  const input =
    "w-full min-h-12 border border-ink/20 bg-transparent px-4 text-base text-ink outline-none transition-colors focus:border-ink aria-[invalid=true]:border-red-700";

  const Field = ({ name, label, error, children }) => (
    <label className="grid gap-2">
      <span className="text-sm text-muted">{label}</span>
      {children}
      {error && (
        <span id={`${name}-error`} className="text-sm text-red-700">
          {error}
        </span>
      )}
    </label>
  );

  return (
    <form action={action} noValidate className="grid gap-5">
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot (hidden from people) */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Field name="service" label={t("service")} error={err("service")}>
        <span className="relative block">
          <select
            name="service"
            defaultValue={v.service || defaultService || ""}
            aria-invalid={!!err("service")}
            aria-describedby={err("service") ? "service-error" : undefined}
            className={`${input} appearance-none pe-10`}
          >
            <option value="" disabled>{t("servicePlaceholder")}</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 end-4 grid place-items-center">
            <ChevronIcon />
          </span>
        </span>
      </Field>

      <Field name="name" label={t("name")} error={err("name")}>
        <input name="name" autoComplete="name" defaultValue={v.name} aria-invalid={!!err("name")}
          aria-describedby={err("name") ? "name-error" : undefined} className={input} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="phone" label={t("phone")} error={err("phone")}>
          <input name="phone" type="tel" dir="ltr" autoComplete="tel" inputMode="tel" defaultValue={v.phone}
            aria-invalid={!!err("phone")} aria-describedby={err("phone") ? "phone-error" : undefined}
            className={`${input} text-start`} />
        </Field>
        <Field name="email" label={t("email")} error={err("email")}>
          <input name="email" type="email" dir="ltr" autoComplete="email" inputMode="email" defaultValue={v.email}
            aria-invalid={!!err("email")} aria-describedby={err("email") ? "email-error" : undefined}
            className={`${input} text-start`} />
        </Field>
      </div>

      <Field name="location" label={t("location")}>
        <input name="location" defaultValue={v.location} className={input} />
      </Field>

      <Field name="message" label={t("message")}>
        <textarea name="message" rows={4} defaultValue={v.message} className={`${input} min-h-28 resize-y py-3`} />
      </Field>

      {err("form") && <p role="alert" className="text-sm text-red-700">{err("form")}</p>}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">{t("privacy")}</p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-ink px-7 text-paper transition-colors hover:bg-ink-soft disabled:opacity-60"
        >
          {pending ? t("sending") : t("submit")}
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </button>
      </div>
    </form>
  );
}