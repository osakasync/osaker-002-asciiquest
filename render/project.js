import {
	ROWS,
	FOV,
	WALL_CHARS,
	SHADE_FAR,
	SHADE_GAMMA,
	Side,
} from '../config.js';

const VIEW_DIST = ROWS / 2 / Math.tan(FOV / 2);
const MIN_D = 1e-6;

// convert perpendicular distance to a wall slice height
export function distanceToHeight(perpD) {
	const d = Math.max(perpD, MIN_D);
	return Math.max(1, Math.min(ROWS, Math.round(VIEW_DIST / d)));
}

export function shade(side, perpD) {
	const t = Math.min(perpD / SHADE_FAR, 1);
	const w = Math.pow(1 - t, SHADE_GAMMA);
	let idx = Math.floor(w * WALL_CHARS.length);
	if (side === Side.HORIZONTAL || side === Side.CORNER)
		idx = Math.max(0, idx - 1);
	return WALL_CHARS[idx];
}
