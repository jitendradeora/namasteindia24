import fs from "fs"

const html = fs.readFileSync(".next-deploy/server/app/tour-rajasthan-22-days.html", "utf8")
const hrefs = [...html.matchAll(/href="([^"]*contact-us[^"]*)"/g)].map((match) => match[1])
console.log([...new Set(hrefs)].join("\n"))
console.log("BUILD", fs.readFileSync(".next-deploy/BUILD_ID", "utf8").trim())
console.log("OLD_SPACE", html.includes("Tour%20Rajasthan") || html.includes("interest=Tour Rajasthan"))
console.log("NEW_SLUG", html.includes("interest=tour-rajasthan"))
