// Records downloads made the native way, a Blob behind a link with a download name, in the form the Artifact stub logs
// them ("file-name data", the data as String() gives it), so the port's downloads compare with the original's. The
// click is swallowed, since a real one would navigate. Other links click as they would.
export const installLinkDownloads = (win: any, downloads: string[]): void => {
  const parts = new WeakMap<object, unknown[]>()
  const urls = new Map<string, unknown[]>()
  const Blob = win.Blob
  win.Blob = class extends Blob {
    constructor(content: unknown[] = [], options?: unknown) {
      super(content, options)
      parts.set(this, content)
    }
  }
  win.URL.createObjectURL = (blob: object) => {
    const url = `blob:recorded/${urls.size + 1}`
    urls.set(url, parts.get(blob) ?? [])
    return url
  }
  win.URL.revokeObjectURL = () => undefined
  const click = win.HTMLAnchorElement.prototype.click
  win.HTMLAnchorElement.prototype.click = function (this: any) {
    const content = urls.get(this.href)
    if (!this.download || !content) return click.call(this)
    downloads.push(`${this.download} ${content.map(String).join('')}`)
  }
}
