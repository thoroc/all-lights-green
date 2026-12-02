// Where both games keep this browser's player id.
export const PLAYER_KEY = 'all-lights-green-player-v1'

// Where both games also send each completion record they write, as a POST of JSON: the game, this browser's random
// player id, the dates, score, side quests and rank, never the player's name. Empty, so nothing is sent: setting it
// is a decision for the training owners with Compliance and the DPO (lawful basis, retention, who reads the records),
// made in a reviewed commit. The address must accept a cross-origin POST from the site.
export const COMPLETIONS_ADDRESS = ''
