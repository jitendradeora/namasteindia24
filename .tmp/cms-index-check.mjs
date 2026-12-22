const urls = [
  "https://cms.namasteindia24.com/",
  "https://cms.namasteindia24.com/robots.txt",
  "https://www.namasteindia24.com/",
]

for (const url of urls) {
  const res = await fetch(url, { redirect: "manual" })
  const text = await res.text()
  const robots = text.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0] || ""
  const title = text.match(/<title>([^<]+)<\/title>/i)?.[1] || ""
  console.log(JSON.stringify({
    url,
    status: res.status,
    location: res.headers.get("location"),
    xRobots: res.headers.get("x-robots-tag"),
    title,
    robots,
    snippet: url.endsWith("robots.txt") ? text.slice(0, 300) : undefined,
  }))
}
