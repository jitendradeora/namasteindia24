const home = "https://www.namasteindia24.com/"

async function fetchText(url) {
  const res = await fetch(url, { redirect: "follow" })
  const buf = Buffer.from(await res.arrayBuffer())
  return { res, html: buf.toString("utf8"), bytes: buf.length }
}

function attrs(tag) {
  const out = {}
  for (const m of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g)) {
    out[m[1].toLowerCase()] = m[3] ?? m[4] ?? ""
  }
  return out
}

const { res, html, bytes } = await fetchText(home)
console.log("HOME", res.status, "bytes", bytes, "cache", res.headers.get("x-nextjs-cache"), "cc", res.headers.get("cache-control"))

const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => attrs(m[0]))
console.log("IMG_COUNT", imgs.length)
for (const img of imgs) {
  console.log("IMG", JSON.stringify({ src: img.src, alt: img.alt, w: img.width, h: img.height, loading: img.loading }))
}

const styles = [...html.matchAll(/\sstyle="/gi)]
console.log("INLINE_STYLE_COUNT", styles.length)
const styleSamples = [...html.matchAll(/<[^>]+style="[^"]{0,180}"[^>]*>/gi)].slice(0, 20).map((m) => m[0])
console.log("INLINE_SAMPLES")
for (const s of styleSamples) console.log(s)

const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)].map((m) => m[1])
console.log("LINKS", hrefs.length)
const unique = [...new Set(hrefs)]
for (const href of unique) console.log("HREF", href)

const jsonld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1])
console.log("JSONLD", jsonld.length)
for (const [i, block] of jsonld.entries()) {
  try {
    const data = JSON.parse(block)
    const types = []
    const walk = (n) => {
      if (!n || typeof n !== "object") return
      if (Array.isArray(n)) return n.forEach(walk)
      if (n["@type"]) types.push(n["@type"])
      Object.values(n).forEach(walk)
    }
    walk(data)
    console.log("JSONLD_TYPES", i, types.join(","))
    const text = JSON.stringify(data)
    console.log("JSONLD_NONWWW", (text.match(/https:\/\/namasteindia24\.com/g) || []).length)
    console.log("JSONLD_WWW", (text.match(/https:\/\/www\.namasteindia24\.com/g) || []).length)
  } catch (e) {
    console.log("JSONLD_INVALID", i, e.message)
  }
}

const imageUrls = [...new Set(imgs.map((img) => img.src).filter(Boolean))]
let total = 0
for (const src of imageUrls) {
  const url = src.startsWith("http") ? src : new URL(src, home).toString()
  try {
    const r = await fetch(url, { method: "HEAD" })
    const len = Number(r.headers.get("content-length") || 0)
    total += len
    console.log("IMG_BYTES", len, r.headers.get("content-type"), url)
  } catch (e) {
    console.log("IMG_ERR", url, e.message)
  }
}
console.log("IMG_TOTAL_HEAD", total)
