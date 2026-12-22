const origin = "https://www.namasteindia24.com"

async function get(url) {
  const res = await fetch(url, { redirect: "manual" })
  const text = await res.text()
  return { res, text }
}

const home = await get(origin + "/")
console.log("HOME", home.res.status, home.text.includes("India, deeply felt."), home.text.includes("type=tailor-made-tour"), !home.text.includes("Tailor-made%20tour"))

const tour = await get(origin + "/tour-rajasthan-22-days/")
const tourHrefs = [...tour.text.matchAll(/href="([^"]*contact-us[^"]*)"/g)].map((m) => m[1])
console.log("TOUR", tour.res.status, [...new Set(tourHrefs)].join(" | "))
console.log("TOUR_OLD", tour.text.includes("Tour%20Rajasthan") || tour.text.includes("interest=Tour%20Rajasthan"))
console.log("TOUR_NEW", tour.text.includes("interest=tour-rajasthan"))

const contact = await get(origin + "/contact-us/?type=tour-enquiry&interest=tour-rajasthan")
console.log("CONTACT", contact.res.status, contact.text.includes("Tour Rajasthan") || contact.text.includes('value="Tour Rajasthan"') || contact.text.includes("tour-rajasthan"))

const cms = await get("https://cms.namasteindia24.com/robots.txt")
console.log("CMS_ROBOTS", cms.res.status, cms.res.headers.get("x-robots-tag"), JSON.stringify(cms.text))

const robots = await get(origin + "/robots.txt")
console.log("PUBLIC_ROBOTS", robots.res.status, robots.text.replace(/\s+/g, " ").trim())

const gql = await fetch("https://cms.namasteindia24.com/graphql", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ query: "{ namasteSeoSettings { robotsTxt } }" }),
})
console.log("GRAPHQL_ROBOTS", await gql.text())

const sitemap = await get(origin + "/sitemap.xml")
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
let ok = 0
for (const url of urls) {
  const page = await get(url)
  if (page.res.status === 200) ok += 1
  else console.log("BAD", page.res.status, url)
}
console.log("SITEMAP_OK", ok, "/", urls.length)
