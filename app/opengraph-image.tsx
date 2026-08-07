import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = siteConfig.siteName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          background: "linear-gradient(135deg, #0a1628 0%, #0f1f38 60%, #152a4a 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#f5a623",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            🔒
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 800, color: "white", lineHeight: 1.1 }}>
          <span>Segurança</span>
          <span style={{ color: "#3b82f6" }}>Automatizada</span>
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#cbd5e1" }}>
          Motores para portão, controles e câmeras de segurança
        </div>
      </div>
    ),
    { ...size }
  );
}
