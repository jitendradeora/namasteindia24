export function prepareHtml(html: string) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object\b[^>]*>[\s\S]*?<\/object>/gi, "")
    .replace(/<embed\b[^>]*\/?>/gi, "")
    .replace(/\s(on[a-z]+)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(\s(?:href|src)\s*=\s*["'])\s*javascript:[^"']*/gi, "$1#")
    .replace(/<p[^>]*>\s*<\/p>/g, "")
    .replace(/\sclass="wp-block-[^"]*"/g, "")
    .replaceAll("https://www.namasteindia24.com", "")
    .replaceAll("https://namasteindia24.com", "")
}
