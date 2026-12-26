/** Server and browser Math libraries can differ in their last bit. Keep SVG
 * attribute strings deterministic while retaining subpixel precision. */
export const cos = (angle: number) => Number(Math.cos(angle).toFixed(12))
export const sin = (angle: number) => Number(Math.sin(angle).toFixed(12))
