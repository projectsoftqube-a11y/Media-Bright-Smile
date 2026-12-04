import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/content/site";
import { OG_SIZE, ogKey, pathFromOgKey, seoPage, seoPages } from "@/lib/seo";

/**
 * Share card (Open Graph / X / WhatsApp / iMessage preview) for every page in src/lib/seo.ts:
 * /og/<key>.jpg, 1200x630. All of them are made at build time (generateStaticParams); any other key is a 404.
 * Brand font: Plus Jakarta Sans (SIL OFL), static TTFs in src/assets/fonts.
 */
export function generateStaticParams() {
  return seoPages().map((p) => ({ key: `${ogKey(p.path)}.jpg` }));
}

const BRAND = "#009ecb";
const BRAND_DARK = "#00769b";
const INK = "#0c1b22";
const BODY = "#4a5458";
const MIST = "#eaf4f7";
const PHOTO_W = 500;

const root = process.cwd();
const font = (w: string) => readFile(join(root, "src/assets/fonts", `PlusJakartaSans-${w}.ttf`));
const assets = Promise.all([
  font("Medium"),
  font("Bold"),
  font("ExtraBold"),
  readFile(join(root, "public/images/brand/logo.png")),
]);

/** The page photo, cropped to the card's photo column (sharp also reads the .webp originals). */
async function photo(src: string) {
  const buf = await sharp(join(root, "public", src))
    .resize(PHOTO_W, OG_SIZE.height, { fit: "cover", position: "attention" })
    .jpeg({ quality: 85 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const headingSize = (s: string) => (s.length <= 26 ? 64 : s.length <= 42 ? 56 : s.length <= 62 ? 48 : 42);
const clip = (s: string, n = 96) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(" ", n - 1))}…`);

/**
 * Text as one flex item per word (the parent wraps them). Plus Jakarta Sans tightens "," "." ":"
 * with GPOS kerning, which the card renderer ignores, so trailing punctuation is pulled back by hand
 * (otherwise "Media, PA" renders as "Media , PA").
 */
const words = (text: string) =>
  text.split(" ").map((w, i) => {
    const p = /[,.:;]$/.test(w) ? w.slice(-1) : "";
    return (
      <div key={i} style={{ display: "flex" }}>
        {p ? w.slice(0, -1) : w}
        {p && <span style={{ marginLeft: "-0.13em" }}>{p}</span>}
      </div>
    );
  });

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const jpg = await card((await params).key);
  if (!jpg) return new Response("Not found", { status: 404 });
  return new Response(jpg, {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
  });
}

/** Cached, so each card is rendered once at build time instead of on every request. */
async function card(key: string): Promise<Uint8Array<ArrayBuffer> | null> {
  "use cache";
  const page = seoPage(pathFromOgKey(key.replace(/\.jpg$/, "")));
  if (!page || !key.endsWith(".jpg")) return null;

  const [medium, bold, extraBold, logo] = await assets;
  const heading = clip(page.heading);

  const png = new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", fontFamily: "Jakarta" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: OG_SIZE.width - PHOTO_W,
          padding: "56px 60px 52px 68px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse markup, not a page */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={179} height={60} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 32, height: 4, borderRadius: 2, background: BRAND }} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                columnGap: "0.3em",
                fontSize: 21,
                fontWeight: 700,
                color: BRAND_DARK,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {words(page.section)}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              columnGap: "0.24em",
              marginTop: 20,
              fontSize: headingSize(heading),
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -1.2,
              color: INK,
            }}
          >
            {words(heading)}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 999,
                background: BRAND_DARK,
                color: "#ffffff",
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              {`Call ${site.phone.display}`}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 21, fontWeight: 700, color: INK }}>
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  fill="#f5a623"
                  d="M12 2.5l2.94 6.04 6.56.9-4.78 4.6 1.17 6.53L12 17.4l-5.89 3.17 1.17-6.53-4.78-4.6 6.56-.9z"
                />
              </svg>
              {`${site.rating.score.toFixed(1)} · ${site.rating.count} Google reviews`}
            </div>
          </div>
          <div style={{ fontSize: 20, fontWeight: 500, color: BODY }}>{site.address.full}</div>
        </div>
      </div>

      <div style={{ display: "flex", position: "relative", width: PHOTO_W, height: OG_SIZE.height, background: MIST }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse markup, not a page */}
        <img src={await photo(page.image)} width={PHOTO_W} height={OG_SIZE.height} alt="" />
        <div style={{ position: "absolute", left: 0, top: 0, width: 10, height: OG_SIZE.height, background: BRAND }} />
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Jakarta", data: medium, weight: 500, style: "normal" },
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
        { name: "Jakarta", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );

  // PNG with a photo in it is ~1 MB; the same card as JPEG is ~100 KB and loads fast in previews
  const jpg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  return new Uint8Array(jpg);
}
