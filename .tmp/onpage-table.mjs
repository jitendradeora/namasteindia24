const origin = "https://www.namasteindia24.com"
const sitemap = await fetch(origin + "/sitemap.xml").then((r) => r.text())
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
}

for (const url of urls) {
  const html = await fetch(url).then((r) => r.text())
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || "")
  const desc = decode(html.match(/name="description" content="([^"]*)"/)?.[1] || "")
  const h1 = decode((html.match(/<h1[\s\S]*?<\/h1>/) || [""])[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)]
  const missingAlt = imgs.filter((m) => !/\salt=/.test(m[0])).length
  const emptyAlt = imgs.filter((m) => /\salt=""/.test(m[0])).length
  console.log(JSON.stringify({ url, title, titleLen: title.length, desc, descLen: desc.length, h1, imgs: imgs.length, missingAlt, emptyAlt }))
}
