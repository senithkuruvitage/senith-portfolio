import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { projects } from '../src/data/projects.ts'
import { profile } from '../src/data/profile.ts'
import { youtubeId } from '../src/utils/youtube.ts'
const root = new URL('../dist/', import.meta.url)
const template = readFileSync(new URL('index.html', root), 'utf8')
const escape = (s) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slugs = new Set()
const ids = new Set()
const validateAsset = (path) => {
  if (path?.startsWith('/') && !existsSync(new URL(path.slice(1), root))) throw new Error('Missing local asset: '+path)
}
validateAsset(profile.portrait)
validateAsset(profile.cv)
for (const project of projects) {
  if (slugs.has(project.slug) || ids.has(project.id)) throw new Error('Duplicate project ID or slug: '+project.slug)
  slugs.add(project.slug)
  ids.add(project.id)
  if (project.youtube && !youtubeId(project.youtube)) throw new Error('Invalid YouTube URL for '+project.name)
  for (const path of [project.image,project.video,project.videoPoster,project.captions,...(project.gallery??[]).map(image=>image.src)]) validateAsset(path)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) throw new Error('Invalid project slug: '+project.slug)
  const target = new URL('projects/'+project.slug+'/', root)
  mkdirSync(target, { recursive: true })
  const title=escape(project.name+' | Senith Kuruvitage')
  const description=escape(project.summary)
  const html=template.replaceAll(/(["'])\.\/assets\//g,'$1../../assets/')
    .replace(/<title>[^<]*<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta\s+name="description"\s+content=")[^"]*"/,'$1'+description+'"')
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*"/,'$1'+title+'"')
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/,'$1'+description+'"')
  writeFileSync(new URL('index.html',target),html)
}
console.log('Generated '+projects.length+' individually addressable project pages.')
