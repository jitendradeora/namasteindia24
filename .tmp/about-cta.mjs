for (const url of [
  "https://www.namasteindia24.com/about-us/",
  "https://www.namasteindia24.com/about-me/",
  "https://www.namasteindia24.com/nepal-trip-planning-guide/",
  "https://www.namasteindia24.com/tour-rajasthan-22-days/",
]) {
  const html = await (await fetch(url)).text()
  const hrefs = [...html.matchAll(/href="([^"]*contact-us[^"]*)"/g)].map((m) => m[1])
  console.log(url, [...new Set(hrefs)])
}
