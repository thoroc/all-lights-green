import type { Played } from '../../fixtures/replay'

// One step of a played journey as a flat record of named parts: its label, each markup area and storage key on its
// own ("markup.panel", "storage.basement-bootcamp-v3"), then the address, canvas, sound and downloads.
export const flattenStep = ({ label, shot }: Played['steps'][number]): Record<string, unknown> => {
  const { markup, storage, ...rest } = shot
  return {
    label,
    ...Object.fromEntries(Object.entries(markup).map(([id, html]) => [`markup.${id}`, html])),
    ...Object.fromEntries(Object.entries(storage).map(([key, value]) => [`storage.${key}`, value])),
    ...rest,
  }
}
