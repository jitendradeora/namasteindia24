const origin = "https://www.namasteindia24.com"

async function get(url, headers = {}) {
  const res = await fetch(url, { headers, redirect: "manual" })
  const buf = Buffer.from(await res.arrayBuffer())
  return { res, buf, text: buf.toString("utf8") }
}

const home = await get(origin + "/")
console.log("HOME", home.res.status, "hsts", home.res.headers.get("strict-transport-security"), "cache", home.res.headers.get("x-nextjs-cache"))
console.log("TITLE", home.text.match(/<title>([^<]+)<\/title>/)?.[1])
console.log("CANONICAL", home.text.match(/rel="canonical" href="([^"]+)"/)?.[1])
console.log("H1", home.text.includes("India, deeply felt."))
console.log("UNFRIENDLY", home.text.includes("Tailor-made%20tour") || home.text.includes("type=Tailor-made"))
console.log("FRIENDLY", [...new Set([...home.text.matchAll(/href="([^"]*contact-us[^"]*)"/g)].map((m) => m[1]))])
console.log("STYLESHEET", /rel="stylesheet"/.test(home.text))
console.log("INLINE_STYLE_TAG", home.text.includes("<style"))
console.log("JSONLD_NONWWW", (home.text.match(/https:\/\/namasteindia24\.com/g) || []).length)

const images = [
  "/_next/image/?url=https%3A%2F%2Fcms.namasteindia24.com%2Fwp-content%2Fuploads%2F2026%2F11%2FRJ-GJ-1.png&w=750&q=65",
  "/_next/image/?url=https%3A%2F%2Fcms.namasteindia24.com%2Fwp-content%2Fuploads%2F2026%2F11%2Frj-copy.jpg&w=750&q=65",
  "/_next/image/?url=https%3A%2F%2Fcms.namasteindia24.com%2Fwp-content%2Fuploads%2F2026%2F11%2Fnamaste-india-24-logo.webp&w=480&q=75",
]
let total = 0
for (const path of images) {
  const img = await get(origin + path, { Accept: "image/avif,image/webp,image/*,*/*;q=0.8" })
  total += img.buf.length
  console.log("IMG", img.res.status, img.res.headers.get("content-type"), img.buf.length, path.slice(0, 80))
}

const sitemap = await get(origin + "/sitemap.xml")
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
console.log("SITEMAP", sitemap.res.status, urls.length)
for (const url of urls) {
  const page = await get(url)
  const title = page.text.match(/<title>([^<]+)<\/title>/)?.[1] || ""
  const desc = page.text.match(/name="description" content="([^"]*)"/)?.[1] || ""
  const canonical = page.text.match(/rel="canonical" href="([^"]+)"/)?.[1] || ""
  const h1 = (page.text.match(/<h1[\s\S]*?<\/h1>/) || [""])[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  const noindex = /noindex/i.test(page.text)
  const jsonld = [...page.text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  let jsonOk = true
  for (const block of jsonld) {
    try { JSON.parse(block[1]) } catch { jsonOk = false }
  }
  const emptyAlt = (page.text.match(/<img\b[^>]*alt=""[^>]*>/g) || []).length
  console.log([page.res.status, title.length, desc.length, canonical === url, h1 ? "h1" : "NOH1", jsonOk ? "ld" : "BADLD", noindex ? "NOINDEX" : "index", emptyAlt, url].join(" | "))
}

const llms = await get(origin + "/llms.txt")
console.log("LLMS_WWW", llms.text.includes("https://www.namasteindia24.com/"))
console.log("LLMS_NONWWW_HOME", llms.text.includes("https://namasteindia24.com/"))

const cmsRobots = await get("https://cms.namasteindia24.com/robots.txt")
console.log("CMS_ROBOTS", cmsRobots.res.status, cmsRobots.res.headers.get("x-robots-tag"), JSON.stringify(cmsRobots.text))

const contact = await get(origin + "/contact-us/?type=tailor-made-tour")
console.log("CONTACT", contact.res.status, contact.text.includes("Tailor-made tour"))

const https = await import("https")
await new Promise((resolve) => {
  https.get(origin + "/", { ALPNProtocols: ["h2", "http/1.1"] }, (res) => {
    console.log("ALPN", res.socket.alpnProtocol, "HTTP", res.httpVersion, res.statusCode)
    res.resume()
    resolve()
  }).on("error", (err) => {
    console.log("ALPN_ERR", err.message)
    resolve()
  })
})
