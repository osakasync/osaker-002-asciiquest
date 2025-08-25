export const FOV = (60 * Math.PI) / 180;
export const COLS = 256;
export const ROWS = 128;

export const WALL_CHARS = ' ..:-*+=#%@'.split(''); // far -> near
export const SHADE_FAR = 20;
export const SHADE_GAMMA = 2.2;

export const deg = (d) => (d * Math.PI) / 180;
export const EPS = 1e-9;
export const MAX_STEPS = 4096;

export const map = [
	[1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 1, 1, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 1, 1],
	[1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

export const playerStart = {
	x: 2,
	y: 3.7,
	facing: deg(45), // facing angle MUST be radians
};

// kinda an enum :D
export const Side = Object.freeze({
	VERTICAL: 'vertical',
	HORIZONTAL: 'horizontal',
	CORNER: 'corner',
});
