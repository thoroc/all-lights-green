// Whether the player stands at the cloud: within eight pixels of its plug, at 628.
export const nearTheCloud = (x: number): boolean => Math.abs(x - 628) < 8
