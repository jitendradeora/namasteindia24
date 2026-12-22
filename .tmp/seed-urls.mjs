import fs from "fs"
const s = fs.readFileSync("C:/xampp/htdocs/namasteindia24/cms/wp-content/mu-plugins/namaste-core/seed/content.json", "utf8")
const m = s.match(/\/contact-us\/\?type=[^"\\]+/g) || []
console.log(m)
