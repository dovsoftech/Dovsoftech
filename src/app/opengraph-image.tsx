import { ImageResponse } from "next/og";

export const alt = "DovSofTech — services informatiques à Yaoundé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage 1200×630 générée automatiquement (WhatsApp, Facebook, LinkedIn…). */
export default function OpengraphImage() {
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
          Yaoundé · Cameroun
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
          Développement web et mobile, réseaux, maintenance et vidéosurveillance
        </div>
      </div>
    ),
    size
  );
}
