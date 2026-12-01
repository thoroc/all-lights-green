// What the games save: a done map of station id to score, and a bonus. Anything may be missing or wrong.
export type Save = { done?: unknown; bonus?: unknown; [field: string]: unknown }
