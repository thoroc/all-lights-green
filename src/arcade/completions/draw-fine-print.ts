// The certificate's small print on the PNG, as the originals draw it: grey 10-pixel text, wrapped word by word to
// lines no wider than 1220, centred, from y 880 and 9 apart.
export const drawFinePrint = (pen: CanvasRenderingContext2D, text: string): void => {
  let line = ''
  let y = 880
  pen.font = '10px "VT323", "Courier New", monospace'
  pen.fillStyle = '#9a8f7a'
  text.split(' ').forEach(word => {
    if (pen.measureText(`${line} ${word}`).width > 1220 && line) {
      pen.fillText(line, 700, y)
      y += 9
      line = word
    } else line = line ? `${line} ${word}` : word
  })
  pen.fillText(line, 700, y)
}
