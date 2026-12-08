"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Icon from "./Icon";
import { services } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";

type FieldErrors = Partial<Record<"nom" | "tel" | "email" | "message", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^\+?[0-9\s().-]{6,20}$/;

export default function ContactForm() {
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
      errs.nom = "Veuillez indiquer votre nom (2 caractères minimum).";
    if (data.tel.trim() && !phoneRe.test(data.tel.trim()))
      errs.tel = "Numéro de téléphone invalide.";
    if (!emailRe.test(data.email.trim()))
      errs.email = "Adresse e-mail invalide.";
    if (data.message.trim().length < 10)
      errs.message = "Votre message doit contenir au moins 10 caractères.";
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
        setServerMessage(
          json.error ?? "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp."
        );
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp."
      );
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
            Nom complet <span className="text-coral">*</span>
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
            Téléphone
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
            E-mail <span className="text-coral">*</span>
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
            Service concerné
          </label>
          <select id="service" name="service" className={inputClass} defaultValue="">
            <option value="">— Choisir un service —</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Autre">Autre</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block font-heading text-sm font-semibold text-night dark:text-white">
            Message <span className="text-coral">*</span>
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
        <label htmlFor="website">Site web</label>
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
          {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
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
                Message envoyé ! Nous vous répondrons dans les meilleurs délais.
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
