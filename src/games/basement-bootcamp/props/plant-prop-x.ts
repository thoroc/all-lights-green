import { plantX } from '../../../arcade'
import type { Game } from '../../../arcade'

// Where Kevin's tap box starts: six pixels left of where the auditor last moved him, as the original's prop.
export const plantPropX = ({ save, config }: Game): number => plantX(save.reg.plant ?? 0, config.plants) - 6
