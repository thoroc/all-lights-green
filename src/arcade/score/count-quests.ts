// The side quests ticked, as the originals count them: every station whose quest is saved as other than 0.
export const countQuests = (q: Record<string, number>): number => Object.values(q).filter(Boolean).length
