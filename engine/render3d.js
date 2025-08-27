import { COLS, ROWS, FOV, FIX_FISHEYE, PLANE_SKEW } from '../config.js';
import { castRay } from '../raycasting/castRay.js';
import { distanceToHeight, shade } from '../render/project.js';

export function render3D(screenEl, px, py, facing, map) {
	const cols = COLS,
		rows = ROWS;

	// look direction
	const dirX = Math.cos(facing);
	const dirY = Math.sin(facing);

	// camera plance(pinhole view) normally perpendicular to direction
	const planeScale = Math.tan(FOV / 2);
	const planeX = (-dirY + PLANE_SKEW * dirX) * planeScale;
	const planeY = (dirX + PLANE_SKEW * dirY) * planeScale;

	const buffer = Array.from({ length: rows }, () => Array(cols).fill(' '));

	for (let col = 0; col < cols; col++) {
		const cameraX = (2 * (col + 0.5)) / cols - 1;

		// raw ray direction
		let rx = dirX + planeX * cameraX;
		let ry = dirY + planeY * cameraX;

		// unit ray direction (needed if fisheye fix is on)
		const invLen = 1 / Math.hypot(rx, ry);
		const ux = rx * invLen,
			uy = ry * invLen;

		// normally you'd just pass the ux and uy normalized rays here
		// but for the fisheye fix switch to work we pass the raw rays
		const hit = castRay(px, py, rx, ry, map);
		// const hit = castRay(px, py, ux, uy, map);

		if (!hit) continue;

		let dist = hit.d;
		if (FIX_FISHEYE) {
			const cosView = ux * dirX + uy * dirY;
			dist = hit.d * cosView;
		}

		const h = distanceToHeight(dist);
		const top = Math.max(0, Math.floor((rows - h) / 2));
		const bot = Math.min(rows - 1, top + h - 1);

		const ch = shade(hit.side, dist);

		for (let r = top; r <= bot; r++) buffer[r][col] = ch;
	}

	screenEl.textContent = buffer.map((r) => r.join('')).join('\n');
}
