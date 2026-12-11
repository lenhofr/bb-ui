// Generates public/og-image.png (1200x630), the Open Graph / social preview image.
// Run from bb-mocks/: node ./scripts/gen-og.mjs
import sharp from "sharp"
import { fileURLToPath } from "node:url"
import path from "node:path"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const W = 1200, H = 630, LOGO = 180

const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#1e3a5f"/><stop offset="1" stop-color="#0f2240"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="80" y="380" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#ffffff">Barrister Booster</text>
  <text x="80" y="450" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="#c9d3de">AI search visibility for law firms.</text>
  <text x="80" y="500" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="#c9d3de">An attorney approves every change.</text>
</svg>`)

const mask = Buffer.from(`<svg width="${LOGO}" height="${LOGO}"><rect width="${LOGO}" height="${LOGO}" rx="28" ry="28"/></svg>`)
const logo = await sharp(path.join(root, "public/bb_logo.png"))
  .resize(LOGO, LOGO, { fit: "cover" })
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer()

await sharp(bg)
  .composite([{ input: logo, left: 80, top: 100 }])
  .png()
  .toFile(path.join(root, "public/og-image.png"))
console.log("wrote public/og-image.png")
