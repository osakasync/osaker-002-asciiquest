import { playerStart } from '../config.js';

export let px = playerStart.x;
export let py = playerStart.y;
export let facing = playerStart.facing;

const MOVE_SPEED = 3.0;
const TURN_SPEED = 2.5;
const RADIUS = 0.2;

export function initPlayer(start = playerStart) {
	px = start.x;
	py = start.y;
	facing = start.facing;
}

export function updatePlayer(dt, keys, map) {
	const turn = (keys['ArrowRight'] ? 1 : 0) - (keys['ArrowLeft'] ? 1 : 0);
	if (turn) facing += turn * TURN_SPEED * dt;

	const forward = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0);
	const strafe = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);

	if (!forward && !strafe) return;

	const dirX = Math.cos(facing);
	const dirY = Math.sin(facing);

	const rightX = -dirY;
	const rightY = dirX;

	const step = MOVE_SPEED * dt;
	const dx = (dirX * forward + rightX * strafe) * step;
	const dy = (dirY * forward + rightY * strafe) * step;

	const nx = px + dx;
	const ny = py + dy;

	// sliding on walls
	if (!collides(nx, py, map)) px = nx;
	if (!collides(px, ny, map)) py = ny;
}

// treat player as a circle with x,y center, check collision at 4 points
function collides(x, y, map) {
	const r = RADIUS;
	return (
		solidAtWorld(x - r, y - r, map) ||
		solidAtWorld(x + r, y - r, map) ||
		solidAtWorld(x - r, y + r, map) ||
		solidAtWorld(x + r, y + r, map)
	);
}

// map a world-space point (x, y) to a grid cell by flooring to integers,
function solidAtWorld(x, y, map) {
	const cx = Math.floor(x),
		cy = Math.floor(y);
	return solidAtCell(cx, cy, map);
}

// returns true if tile (cx, cy) is solid. OOB is also solid
function solidAtCell(cx, cy, map) {
	const H = map.length,
		W = map[0].length;
	if (cx < 0 || cx >= W || cy < 0 || cy >= H) return true;
	const row = H - 1 - cy;
	return map[row][cx] !== 0;
}
