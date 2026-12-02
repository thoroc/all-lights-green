import type { Game } from '../game'
import { PIP_PARTS } from '../pip'
import { countQuests, totalScore } from '../score'
import { drawFinePrint } from './draw-fine-print'
import { rankName } from './rank-name'
import { today } from './today'

const pixel = '"Press Start 2P", "Courier New", monospace'
const terminal = '"VT323", "Courier New", monospace'

// The certificate as a PNG, as the originals' certPNG: a 1400 by 990 page with a double border; the game, the heading,
// the name (shrunk until it fits), what was cleared, the rank, the score, side quests and date, the etiquette, Pip at
// five times size, the signature, and the small print wrapped to fit. Throws when the browser cannot draw it.
export const certificatePng = (game: Game): Uint8Array => {
  const { doc, save, config, host } = game
  const canvas = doc.createElement('canvas')
  canvas.width = 1400
  canvas.height = 990
  const pen = canvas.getContext('2d')
  if (!pen) throw new Error('this browser cannot draw the certificate')
  const total = totalScore(config.stations, save.done, save.bonus)
  const name = save.name || 'YOUR NAME HERE'
  const line = (text: string, y: number, font: string, colour: string): void => {
    pen.font = font
    pen.fillStyle = colour
    pen.fillText(text, 700, y)
  }
  pen.fillStyle = '#f6eedc'
  pen.fillRect(0, 0, 1400, 990)
  pen.strokeStyle = '#241a47'
  pen.lineWidth = 10
  pen.strokeRect(30, 30, 1340, 930)
  pen.lineWidth = 3
  pen.strokeRect(52, 52, 1296, 886)
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  line(config.cert.title, 140, `26px ${pixel}`, '#7a2b55')
  line(config.cert.heading, 205, `30px ${pixel}`, '#241a47')
  line('This certifies that', 295, `44px ${terminal}`, '#241a47')
  let size = 54
  do {
    pen.font = `${size}px ${pixel}`
    size -= 4
  } while (pen.measureText(name).width > 1180 && size > 14)
  pen.fillStyle = '#241a47'
  pen.fillText(name, 700, 385)
  line(config.cert.cleared, 475, `40px ${terminal}`, '#241a47')
  line(rankName(config, total), 550, `24px ${pixel}`, '#7a2b55')
  const quests = `Side quests ${countQuests(save.q)} / ${config.jobs}`
  line(`Score ${total}      ${quests}      ${today(host.dateNow())}`, 625, `40px ${terminal}`, '#241a47')
  line('Transparent, safe, considerate, accountable.', 690, `40px ${terminal}`, '#7a2b55')
  PIP_PARTS.forEach(([x, y, width, height, colour]) => {
    pen.fillStyle = colour
    pen.fillRect(700 + x * 5, 742 + y * 5, width * 5, height * 5)
  })
  line('Signed, Pip (the agent)', 850, `34px ${terminal}`, '#241a47')
  drawFinePrint(pen, config.cert.fine)
  const binary = atob(canvas.toDataURL('image/png').split(',')[1] ?? '')
  return Uint8Array.from(binary, character => character.charCodeAt(0))
}
