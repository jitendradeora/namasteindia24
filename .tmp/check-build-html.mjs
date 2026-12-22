import fs from "fs"
const html = fs.readFileSync("C:/xampp/htdocs/namasteindia24/namasteindia24/.next-deploy/server/app/index.html", "utf8")
console.log("unfriendly", html.includes("Tailor-made%20tour") || html.includes("Tailor-made tour"))
console.log("friendly tailor-made-tour", html.includes("type=tailor-made-tour"))
console.log("friendly tailor-made", html.includes("type=tailor-made"))
console.log("css link", /rel="stylesheet"/.test(html))
console.log("style tag", html.includes("<style"))
const hrefs = [...html.matchAll(/href="([^"]*contact-us[^"]*)"/g)].map((m) => m[1])
console.log("contact hrefs", [...new Set(hrefs)])
