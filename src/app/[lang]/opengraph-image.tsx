import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/i18n";
import { hasLocale, defaultLocale } from "@/lib/i18n/config";

export const alt = "DovSofTech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage 1200×630 générée automatiquement (WhatsApp, Facebook, LinkedIn…). */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : defaultLocale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B2545",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#4ade9a",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {dict.site.ogEyebrow}
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 700, marginTop: 24 }}>
          DovSofTech
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 42,
            marginTop: 28,
            color: "#e2e8f0",
            maxWidth: 900,
            lineHeight: 1.3,
          }}
        >
          {dict.site.ogLine}
        </div>
      </div>
    ),
    size
  );
}
