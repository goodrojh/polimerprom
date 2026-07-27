/**
 * Скачивает исходники фотографий из Higgsfield и кладёт их в public/img
 * в виде оптимизированных webp.
 *
 *   node scripts/fetch-images.mjs <map.json>
 *
 * map.json — { "имя-файла-без-расширения": "имя-файла-в-cdn.png" }
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import url from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'public', 'img')
const BASE = 'https://d8j0ntlcm91z4.cloudfront.net/user_3F3HzsiEjVlPFbxoASwklkZ4WXK/'

const map = JSON.parse(await fs.readFile(process.argv[2], 'utf8'))
await fs.mkdir(OUT, { recursive: true })

for (const [name, file] of Object.entries(map)) {
  const dest = path.join(OUT, `${name}.webp`)
  if (await fs.access(dest).then(() => true, () => false)) {
    console.log(`skip  ${name}`)
    continue
  }

  const res = await fetch(BASE + file)
  if (!res.ok) {
    console.log(`FAIL  ${name} — ${res.status}`)
    continue
  }

  const img = sharp(Buffer.from(await res.arrayBuffer()))
  const meta = await img.metadata()
  const width = Math.min(meta.width, name.startsWith('hero') ? 2200 : 1800)
  await img.resize({ width }).webp({ quality: 82 }).toFile(dest)

  const { size } = await fs.stat(dest)
  console.log(`ok    ${name}  ${width}px  ${(size / 1024).toFixed(0)} KB`)
}
