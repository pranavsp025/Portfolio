/** What the thumbs are doing. Written by TouchControls, read by the game loop every frame. Stick values run from -1 to 1. */
export type TouchInput = { mx: number; my: number; ax: number; ay: number; aiming: boolean; fire: boolean };
export const noTouch = (): TouchInput => ({ mx: 0, my: 0, ax: 0, ay: 0, aiming: false, fire: false });
