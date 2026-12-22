const html = await fetch("https://www.namasteindia24.com/").then((r) => r.text())
const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])
console.log("JSONLD", blocks.length)
for (const [i, block] of blocks.entries()) {
  const data = JSON.parse(block)
  const types = []
  const walk = (n) => {
    if (!n || typeof n !== "object") return
    if (Array.isArray(n)) return n.forEach(walk)
    if (n["@type"]) types.push(Array.isArray(n["@type"]) ? n["@type"].join("+") : n["@type"])
    Object.values(n).forEach(walk)
  }
  walk(data)
  console.log(i, [...new Set(types)].join(", "))
}
const tour = await fetch("https://www.namasteindia24.com/tour-india-gujarat-22-days/").then((r) => r.text())
console.log("GUJARAT_OFFER", tour.includes('"price":"2950"') || tour.includes('"price":2950'), tour.includes("TouristTrip"))
