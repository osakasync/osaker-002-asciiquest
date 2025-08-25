import { COLS, ROWS, FOV } from '../config.js';
import { castRay } from '../raycasting/castRay.js';
import { distanceToHeight, shade } from '../render/project.js';

export function render3D(screenEl, px, py, facing, map) {
	const cols = COLS,
		rows = ROWS;

	const dirX = Math.cos(facing);
	const dirY = Math.sin(facing);

	const planeScale = Math.tan(FOV / 2);
	const planeX = -dirY * planeScale;
	const planeY = dirX * planeScale;

	const buffer = Array.from({ length: rows }, () => Array(cols).fill(' '));

	for (let col = 0; col < cols; col++) {
		const cameraX = (2 * (col + 0.5)) / cols - 1;

		// ray direction = forward + cameraPlane * cameraX
		let rx = dirX + planeX * cameraX;
		let ry = dirY + planeY * cameraX;

		const invLen = 1 / Math.hypot(rx, ry);
		const ux = rx * invLen,
			uy = ry * invLen;

		const hit = castRay(px, py, ux, uy, map);
		if (!hit) continue;

		// perpendicular distance to camera direction prevent fisheye effect
		const cosView = ux * dirX + uy * dirY;
		const perpD = hit.d * cosView;

		const h = distanceToHeight(perpD);
		const top = Math.max(0, Math.floor((rows - h) / 2));
		const bot = Math.min(rows - 1, top + h - 1);

		const ch = shade(hit.side, perpD);

		for (let r = top; r <= bot; r++) buffer[r][col] = ch;
	}

	screenEl.textContent = buffer.map((r) => r.join('')).join('\n');
}
