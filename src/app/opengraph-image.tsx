import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Socio Theory Lab — Brand Strategy & Digital Marketing Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function getCachedLogoData(): Promise<string | null> {
  "use cache";
  cacheLife("max");
  try {
    const buf = await readFile(join(process.cwd(), "public/assets/logo.png"));
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const logoSrc = await getCachedLogoData();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #01102B 0%, #011232 55%, #021A42 100%)",
          color: "#F5EFE0",
          fontFamily: "Georgia, serif",
          border: "2px solid rgba(227, 187, 98, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "700px",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontFamily: "system-ui, sans-serif",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#E3BB62",
              marginBottom: "24px",
            }}
          >
            Brand Strategy &amp; Digital Marketing
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#EECF6F",
              marginBottom: "24px",
            }}
          >
            Charged with ideas. Powered by strategy.
          </div>
          <div
            style={{
              fontSize: 26,
              fontFamily: "system-ui, sans-serif",
              lineHeight: 1.45,
              color: "#B9C2D6",
            }}
          >
            Brand building, content, and measurable growth across India, the UAE, the US,
            and Australia.
          </div>
        </div>
        {logoSrc ? (
          // Satori ImageResponse requires standard <img> tags rather than next/image.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoSrc}
            alt="Socio Theory Lab logo"
            width={240}
            height={240}
            style={{
              objectFit: "contain",
              borderRadius: "24px",
            }}
          />
        ) : null}
      </div>
    ),
    size,
  );
}
