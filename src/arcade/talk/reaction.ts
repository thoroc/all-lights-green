// What a colleague says at the end, from the player's mistakes (miss) and what they let slip (flag).
export type Reaction = (save: { miss: Record<string, number>; flag: Record<string, number> }) => string
