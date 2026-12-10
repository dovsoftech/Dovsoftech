import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Limite de fréquence (5 envois / heure / adresse IP). Stockée en mémoire : elle
// se réinitialise au redémarrage du serveur, ce qui suffit contre les abus simples.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

type Lang = "fr" | "en";

// Messages d'erreur renvoyés au visiteur, dans sa langue.
const messages = {
  fr: {
    rate: "Trop de messages envoyés. Réessayez plus tard ou écrivez-nous sur WhatsApp.",
    invalid: "Requête invalide.",
    fast: "Formulaire soumis trop rapidement. Patientez un instant et réessayez.",
    fields: "Merci de vérifier les champs : nom, e-mail et message.",
    smtp: "L'envoi d'e-mails n'est pas configuré sur le serveur. Contactez-nous directement par WhatsApp ou téléphone.",
    server: "L'envoi a échoué côté serveur. Réessayez ou contactez-nous par WhatsApp.",
  },
  en: {
    rate: "Too many messages sent. Please try again later or message us on WhatsApp.",
    invalid: "Invalid request.",
    fast: "The form was submitted too quickly. Please wait a moment and try again.",
    fields: "Please check the fields: name, e-mail and message.",
    smtp: "E-mail sending is not configured on the server. Please contact us directly by WhatsApp or phone.",
    server: "Sending failed on the server. Please try again or contact us on WhatsApp.",
  },
} satisfies Record<Lang, Record<string, string>>;

function str(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.slice(0, max).trim() : "";
}

/** Langue du visiteur, déduite de la page d'où il écrit (/en/… ou /fr/…). */
function langOf(request: Request): Lang {
  const ref = request.headers.get("referer") ?? "";
  try {
    return new URL(ref).pathname.split("/")[1] === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export async function POST(request: Request) {
  const m = messages[langOf(request)];
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnu";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: m.rate },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: m.invalid }, { status: 400 });
  }

  const nom = str(body.nom, 100);
  const tel = str(body.tel, 30);
  const email = str(body.email, 200);
  const service = str(body.service, 120);
  const message = str(body.message, 5000);
  const honeypot = str(body.website, 100);
  const elapsed = Number(body.elapsed) || 0;

  // Anti-spam : champ caché rempli (robot) ou formulaire soumis trop vite (< 3 s).
  if (honeypot.length > 0) {
    // Réponse discrète : ne pas révéler la détection.
    return NextResponse.json({ ok: true });
  }
  if (elapsed < 3000) {
    return NextResponse.json(
      { error: m.fast },
      { status: 400 }
    );
  }

  // Validation serveur
  if (nom.length < 2 || !emailRe.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: m.fields },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.error(
      "[contact] Variables SMTP manquantes (SMTP_HOST, SMTP_USER, SMTP_PASS)."
    );
    return NextResponse.json(
      {
        error: m.smtp,
      },
      { status: 500 }
    );
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const from =
    process.env.SMTP_FROM ?? `Site DovSofTech <${user}>`;
  const to = process.env.CONTACT_TO ?? "dovsoftech@gmail.com";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE !== "false" && port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: `Nouveau message — ${service || "Contact"} — ${nom}`,
      text: [
        `Nom : ${nom}`,
        `Téléphone : ${tel || "non renseigné"}`,
        `E-mail : ${email}`,
        `Service : ${service || "non précisé"}`,
        `Langue du visiteur : ${langOf(request)}`,
        "",
        "Message :",
        message,
      ].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Échec d'envoi SMTP :", err);
    return NextResponse.json(
      {
        error: m.server,
      },
      { status: 502 }
    );
  }
}
