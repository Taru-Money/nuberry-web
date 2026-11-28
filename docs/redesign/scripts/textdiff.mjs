// Compare what a reader and a search engine get from two builds of the site.
// usage: node textdiff.mjs <distMain> <distBranch>
// Empty alt="" (decorative images) carries no words and is not compared.
// For every HTML page it compares, in order:
//   words  - the body's text content (scripts and styles removed; CSS text-transform cannot hide a change,
//            because this is source text, not rendered text), plus alt, aria-label, placeholder and title attributes
//   head   - <title>, every <meta> name/property + content, canonical, and every JSON-LD block
//   links  - every href (internal routes and external URLs), in order
//   wiring - waitlist form sources, input names/types, ids, data-* hooks read by client.js
// Exit code 1 if anything differs. Pages present in one build only are reported too.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const [a, b] = process.argv.slice(2)
const pages = (root) => { const out = []; const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) out.push(relative(root, p).replace(/\\/g, '/')) } }; walk(root); return out.sort() }
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
const norm = (s) => decode(s).replace(/\s+/g, ' ').trim()

function extract(html) {
  const head = /<head[\s\S]*?<\/head>/.exec(html)?.[0] ?? ''
  const body = /<body[\s\S]*<\/body>/.exec(html)?.[0] ?? html
  const clean = body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
  const words = norm(clean.replace(/<[^>]+>/g, ' ')).split(' ')
  const attrs = [...clean.matchAll(/\s(alt|aria-label|placeholder|title)="([^"]+)"/g)].map((m) => `${m[1]}=${norm(m[2])}`)
  const headInfo = [
    'title=' + norm(/<title>([\s\S]*?)<\/title>/.exec(head)?.[1] ?? ''),
    ...[...head.matchAll(/<meta\s+(?:name|property)="([^"]+)"\s+content="([^"]*)"/g)].map((m) => `meta:${m[1]}=${norm(m[2])}`),
    ...[...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => 'canonical=' + m[1]),
    ...[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => 'jsonld=' + m[1]),
  ]
  const links = [...clean.matchAll(/\shref="([^"]+)"/g)].map((m) => m[1])
  const wiring = [
    ...[...clean.matchAll(/data-waitlist="([^"]*)"/g)].map((m) => 'waitlist-source=' + m[1]),
    ...[...clean.matchAll(/<input\b[^>]*>/g)].map((m) => 'input:' + ((/\sname="([^"]*)"/.exec(m[0]) || [])[1] ?? '') + ':' + ((/\stype="([^"]*)"/.exec(m[0]) || [])[1] ?? '')),
    ...[...clean.matchAll(/\sid="([^"]+)"/g)].map((m) => 'id=' + m[1]),
    ...[...clean.matchAll(/\s(data-(?:theme-toggle|share|waitlist-msg))\b/g)].map((m) => 'hook=' + m[1]),
  ]
  return { words, attrs, headInfo, links, wiring }
}

function firstDiff(x, y) {
  let i = 0
  while (i < x.length && i < y.length && x[i] === y[i]) i++
  if (i === x.length && i === y.length) return null
  return { at: i, main: x.slice(Math.max(0, i - 8), i + 12).join(' '), branch: y.slice(Math.max(0, i - 8), i + 12).join(' '), lengths: [x.length, y.length] }
}
const setDiff = (x, y) => ({ removed: [...new Set(x)].filter((v) => !y.includes(v)), added: [...new Set(y)].filter((v) => !x.includes(v)) })

const pa = pages(a), pb = pages(b)
let problems = 0
for (const p of pa.filter((p) => !pb.includes(p))) { problems++; console.log(`MISSING on branch: ${p}`) }
for (const p of pb.filter((p) => !pa.includes(p))) { problems++; console.log(`NEW on branch: ${p}`) }
let wordsTotal = 0
for (const p of pa.filter((p) => pb.includes(p))) {
  const x = extract(readFileSync(join(a, p), 'utf8')), y = extract(readFileSync(join(b, p), 'utf8'))
  wordsTotal += x.words.length
  for (const key of ['words', 'attrs', 'headInfo', 'links']) {
    const d = firstDiff(x[key], y[key])
    if (d) { problems++; console.log(`\n[${p}] ${key} differ at #${d.at} (main ${d.lengths[0]}, branch ${d.lengths[1]})\n  main:   ${d.main}\n  branch: ${d.branch}`) }
  }
  const w = setDiff(x.wiring, y.wiring)
  if (w.removed.length) { problems++; console.log(`\n[${p}] wiring removed: ${w.removed.join(', ')}`) }
  if (w.added.length) console.log(`[${p}] wiring added (informational): ${w.added.join(', ')}`)
}
console.log(`\n${pa.length} pages, ${wordsTotal} words compared. ${problems ? problems + ' difference(s).' : 'No differences in words, attributes, head, links or wiring.'}`)
process.exit(problems ? 1 : 0)
