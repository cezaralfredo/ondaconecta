import path from 'node:path'
import sharp from 'sharp'

const [, , inputPath, slug] = process.argv
if (!inputPath || !slug) {
  console.error('Usage: node scripts/convert-cover.mjs <input-image-path> <slug>')
  process.exit(1)
}

const cleanSlug = slug.replace(/\.mdx$/, '').replace(/[^a-z0-9-]/gi, '')
const outPath = path.join(process.cwd(), 'public', 'images', 'blog-post', `${cleanSlug}.webp`)

await sharp(inputPath)
  .resize(1200, 675, { fit: 'cover' })
  .webp({ quality: 84 })
  .toFile(outPath)

console.log(`Saved 1200x675 WebP cover: ${outPath}`)
