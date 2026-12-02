// A built page with the text of each local script put inline, where its tag was. Journeys write a page into a window
// rather than load it, and an external script would need happy-dom's fetch, which the faked timers can stall.
export const inlineScripts = (page: string, read: (src: string) => string): string =>
  page.replace(/<script src="(?!https?:)([^"]+)"><\/script>/g, (_tag, src: string) => `<script>${read(src)}</script>`)
