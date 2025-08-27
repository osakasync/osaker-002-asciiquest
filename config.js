export const FOV = (60 * Math.PI) / 180;
export const COLS = 256;
export const ROWS = 128;
export const PLANE_SKEW = 0; // debug tiny skew of camera plane (0 = perpendicular)

export const WALL_CHARS = ' ..:-*+=%#@'.split(''); // far -> near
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

// runtime toggles (debug/teaching)
export let NORMALIZE_RAYS = true; // normalize ray dirs before dda
export let FIX_FISHEYE = true; // use perpendicular distance for height
export let STRETCH = true; // scale the ascii screen to fill viewport

export const getNormalize = () => NORMALIZE_RAYS;
export const getFisheye = () => FIX_FISHEYE;
export const getStretch = () => STRETCH;

export const toggleNormalize = () => (NORMALIZE_RAYS = !NORMALIZE_RAYS);
export const toggleFisheye = () => (FIX_FISHEYE = !FIX_FISHEYE);
export const toggleStretch = () => (STRETCH = !STRETCH);

export const setStretch = (on) => (STRETCH = !!on);
