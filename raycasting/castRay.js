import {
	firstVertical,
	firstHorizontal,
	normalizeDir,
	goAlongRay,
} from './firstCross.js';
import { EPS, MAX_STEPS, Side, NORMALIZE_RAYS } from '../config.js';

const frac = (v) => v - Math.floor(v);

// cast a ray from (px,py) in direction (dx,dy) through the grid using DDA
export function castRay(px, py, dx, dy, map) {
	const { ux, uy, len } = NORMALIZE_RAYS
		? normalizeDir(dx, dy)
		: { ux: dx, uy: dy, len: Math.hypot(dx, dy) };

	if (len === 0) return null;

	({ px, py } = goAlongRay(px, py, ux, uy, EPS));

	let cx = Math.floor(px);
	let cy = Math.floor(py);

	let { stepX, dVert0, dStepX } = firstVertical(px, ux);
	let { stepY, dHoriz0, dStepY } = firstHorizontal(py, uy);

	let d = 0;
	let side = null;
	const W = map[0].length,
		H = map.length;

	const inBounds = (x, y) => x >= 0 && x < W && y >= 0 && y < H;

	const isWall = (x, y) => {
		if (!inBounds(x, y)) return null;
		const row = H - 1 - y;
		const col = x;
		return map[row][col] !== 0;
	};

	for (let i = 0; i < MAX_STEPS; i++) {
		// choose which boundary we hit next.
		if (dVert0 + EPS < dHoriz0) {
			// vertical grid line is closest
			d = dVert0;
			cx += stepX;
			side = Side.VERTICAL;
			dVert0 += dStepX;
		} else if (dHoriz0 + EPS < dVert0) {
			// horizontal grid line is closest
			d = dHoriz0;
			cy += stepY;
			side = Side.HORIZONTAL;
			dHoriz0 += dStepY;
		} else {
			// hit a corner
			d = Math.min(dVert0, dHoriz0);
			cx += stepX;
			cy += stepY;
			side = Side.CORNER;
			dVert0 += dStepX;
			dHoriz0 += dStepY;
		}

		if (!inBounds(cx, cy)) return null;

		const wall = isWall(cx, cy);
		if (wall === true) {
			const hitX = px + ux * d;
			const hitY = py + uy * d;

			// this would be needed for texturing
			// for ASCIIquest it's useless for now, but it might change :P
			let u = 0;
			if (side === Side.VERTICAL) u = frac(hitY);
			else if (side === Side.HORIZONTAL) u = frac(hitX);
			else u = 0;

			return { cellX: cx, cellY: cy, side, d, hitX, hitY, stepX, stepY, u };
		} else if (wall === null) {
			return null;
		}
	}

	// ray didn't hit anything
	return null;
}
