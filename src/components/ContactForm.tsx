"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Icon from "./Icon";
import type { Locale } from "@/lib/i18n/config";

type Status = "idle" | "sending" | "success" | "error";

type FieldErrors = Partial<Record<"nom" | "tel" | "email" | "message", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^\+?[0-9\s().-]{6,20}$/;

type FormLabels = {
  name: string;
  phone: string;
  email: string;
  service: string;
  choose: string;
  other: string;
  message: string;
  honeypot: string;
  send: string;
  sending: string;
  success: string;
  fail: string;
  errName: string;
  errPhone: string;
  errEmail: string;
  errMessage: string;
};

export default function ContactForm({
  lang,
  labels: t,
  serviceTitles,
}: {
  lang: Locale;
  labels: FormLabels;
  serviceTitles: string[];
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const mountedAt = useRef(Date.now());
  const reduced = useReducedMotion();

  const validate = (data: {
    nom: string;
    tel: string;
    email: string;
    message: string;
  }): FieldErrors => {
    const errs: FieldErrors = {};
    if (data.nom.trim().length < 2)
      errs.nom = t.errName;
    if (data.tel.trim() && !phoneRe.test(data.tel.trim()))
      errs.tel = t.errPhone;
    if (!emailRe.test(data.email.trim()))
      errs.email = t.errEmail;
    if (data.message.trim().length < 10)
      errs.message = t.errMessage;
    return errs;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data = {
      nom: String(fd.get("nom") ?? ""),
      tel: String(fd.get("tel") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          lang,
          service: String(fd.get("service") ?? ""),
          website: String(fd.get("website") ?? ""), // honeypot
          elapsed: Date.now() - mountedAt.current,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        form.reset();
        mountedAt.current = Date.now();
      } else {
        setStatus("error");
        setServerMessage(json.error ?? t.fail);
      }
    } catch {
      setStatus("error");
      setServerMessage(t.fail);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-night placeholder:text-slate-400 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 dark:border-white/15 dark:bg-white/5 dark:text-white";
  const errorText = "mt-1 text-xs text-coral";

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            {t.name} <span className="text-coral">*</span>
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
            aria-invalid={Boolean(errors.nom)}
            aria-describedby={errors.nom ? "err-nom" : undefined}
          />
          {errors.nom && <p id="err-nom" className={errorText}>{errors.nom}</p>}
        </div>

        <div>
          <label htmlFor="tel" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            {t.phone}
          </label>
          <input
            id="tel"
            name="tel"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={inputClass}
            aria-invalid={Boolean(errors.tel)}
            aria-describedby={errors.tel ? "err-tel" : undefined}
          />
          {errors.tel && <p id="err-tel" className={errorText}>{errors.tel}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            {t.email} <span className="text-coral">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && (
            <p id="err-email" className={errorText}>{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            {t.service}
          </label>
          <select id="service" name="service" className={inputClass} defaultValue="">
            <option value="">{t.choose}</option>
            {serviceTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
            <option value={t.other}>{t.other}</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            {t.message} <span className="text-coral">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={10}
            className={inputClass}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
          />
          {errors.message && (
            <p id="err-message" className={errorText}>{errors.message}</p>
          )}
        </div>
      </div>

      {/* Honeypot anti-spam : invisible pour les humains */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">{t.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col items-start gap-4">
        <motion.button
          type="submit"
          disabled={status === "sending"}
          whileHover={reduced ? undefined : { scale: 1.02 }}
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Icon name="send" className="h-5 w-5" />
          {status === "sending" ? t.sending : t.send}
        </motion.button>

        <AnimatePresence>
          {status === "success" && (
            <motion.p
              initial={reduced ? {} : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
              role="status"
              className="w-full rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary-dark dark:text-primary-light"
            >
              <span className="flex items-start gap-2">
                <Icon name="check-circle" className="mt-0.5 h-5 w-5 shrink-0" />
                {t.success}
              </span>
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={reduced ? {} : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
              role="alert"
              className="w-full rounded-xl bg-coral/10 p-4 text-sm font-medium text-coral"
            >
              <span className="flex items-start gap-2">
                <Icon name="x" className="mt-0.5 h-5 w-5 shrink-0" />
                {serverMessage}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
