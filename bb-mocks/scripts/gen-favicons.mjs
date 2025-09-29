import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import toIco from 'to-ico'

const publicDir = path.resolve(process.cwd(), 'public')
const srcPng = path.join(publicDir, 'bb_logo.png')

const targets = [16, 32, 48, 180, 192, 512]

async function ensurePublic() {
  try {
    await fs.access(publicDir)
  } catch {
    throw new Error(`public directory not found at ${publicDir}`)
  }
}

async function generatePngs() {
  const buffers = {}
  for (const size of targets) {
    const outPath = path.join(publicDir, `favicon-${size}x${size}.png`)
    const buf = await sharp(srcPng)
      .resize(size, size, { fit: 'cover' })
      .png({ compressionLevel: 9 })
      .toBuffer()
    await fs.writeFile(outPath, buf)
    buffers[size] = buf
    console.log(`✓ wrote ${path.basename(outPath)}`)
  }
  return buffers
}

async function generateIco(buffers) {
  const sizesForIco = [16, 32, 48].filter((s) => buffers[s])
  const ico = await toIco(sizesForIco.map((s) => buffers[s]))
  const icoPath = path.join(publicDir, 'favicon.ico')
  await fs.writeFile(icoPath, ico)
  console.log(`✓ wrote ${path.basename(icoPath)}`)
}

async function main() {
  await ensurePublic()
  const buffers = await generatePngs()
  await generateIco(buffers)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
