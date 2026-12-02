// A page with the site's version written wherever it marks it with __VERSION__.
export const stampVersion = (html: string, version: string): string => html.replaceAll('__VERSION__', version)
