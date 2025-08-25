export function normalizeDir(dx, dy) {
	const len = Math.hypot(dx, dy);
	if (len === 0) return { ux: 0, uy: 0, len: 0 };
	return { ux: dx / len, uy: dy / len, len };
}

export function goAlongRay(px, py, ux, uy, eps) {
	return { px: px + ux * eps, py: py + uy * eps };
}

// getting the closest vertical grid line
export function firstVertical(px, ux) {
	if (ux === 0) return { stepX: 0, dVert0: Infinity, dStepX: Infinity };

	const cx = Math.floor(px);

	const stepX = ux > 0 ? 1 : -1;
	const xV = ux > 0 ? cx + 1 : cx;
	const dVert0 = (xV - px) / ux;
	const dStepX = 1 / Math.abs(ux);

	return { stepX, dVert0, dStepX };
}

// getting the closest horizontal grid line
export function firstHorizontal(py, uy) {
	if (uy === 0) return { stepY: 0, dHoriz0: Infinity, dStepY: Infinity };

	const cy = Math.floor(py);

	const stepY = uy > 0 ? 1 : -1;
	const yH = uy > 0 ? cy + 1 : cy;
	const dHoriz0 = (yH - py) / uy;
	const dStepY = 1 / Math.abs(uy);

	return { stepY, dHoriz0, dStepY };
}
