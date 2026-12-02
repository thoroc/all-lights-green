// The room's drawing state, in place of the originals' closure variables: the room canvas (c), the two 100-pixel
// scratch canvases an outlined object is painted and stamped on (scv, sg; siv, si), the canvas being painted now (g),
// the camera (cam), the vertical offset while painting on scratch (yo), the view size in room pixels (VW, VH), the
// screen pixels per room pixel (K), the animation tick, and whether reduced motion is asked for (still).
export type View = {
  main: CanvasRenderingContext2D
  scratch: CanvasRenderingContext2D
  silhouette: CanvasRenderingContext2D
  scratchCanvas: HTMLCanvasElement
  silhouetteCanvas: HTMLCanvasElement
  target: CanvasRenderingContext2D
  cam: number
  yo: number
  vw: number
  vh: number
  k: number
  tick: number
  still: boolean
}
