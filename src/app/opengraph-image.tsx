import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const alt =
  "Cirugía Segura: información clara sobre procedimientos y cirugías en Ecuador";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const illustration = await readFile(
    join(process.cwd(), "public", "equipo-medico-og.png"),
  );
  const imageSource = `data:image/png;base64,${illustration.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "58px",
          backgroundColor: "#f3f6f1",
          color: "#193d36",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: "58%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingRight: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                backgroundColor: "#193d36",
                color: "#b9d8c8",
                fontSize: "40px",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              +
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "21px", fontWeight: 700 }}>
                {site.name}
              </span>
              <span
                style={{
                  marginTop: "5px",
                  color: "#52796d",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                Atención e información en {site.location}
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Georgia, serif",
              fontSize: "59px",
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            <span>Tu salud merece</span>
            <span style={{ color: "#347b68", fontStyle: "italic" }}>
              decisiones claras.
            </span>
          </div>
          <p
            style={{
              maxWidth: "570px",
              marginTop: "25px",
              color: "#3d5d55",
              fontSize: "21px",
              lineHeight: 1.45,
            }}
          >
            Conoce opciones de procedimientos y cirugías con información cercana
            y clara.
          </p>
        </div>
        <div
          style={{
            width: "42%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            borderRadius: "220px 220px 26px 26px",
            backgroundColor: "#dce9e0",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px",
              borderRadius: "220px 220px 26px 26px",
              backgroundColor: "#ffffff",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src={imageSource}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}