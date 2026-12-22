const urls = [
  "https://www.namasteindia24.com/",
  "https://www.namasteindia24.com/about-us/",
  "https://www.namasteindia24.com/about-me/",
  "https://www.namasteindia24.com/india-tour/",
]
for (const url of urls) {
  const html = await (await fetch(url)).text()
  const h1 = html.match(/<h1[\s\S]*?<\/h1>/)?.[0]
  console.log(url, h1)
}
