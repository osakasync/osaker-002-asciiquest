import {
	map,
	getNormalize,
	toggleNormalize,
	getFisheye,
	toggleFisheye,
} from './config.js';
import { initInput, keys, debugHold } from './controls/input.js';
import { initPlayer, updatePlayer, px, py, facing } from './player/player.js';
import { render3D } from './engine/render3d.js';
import { resizeScreen, toggleStretch, getStretch } from './ui/resize.js';
import {
	showOverlay,
	hideOverlay,
	renderOverlay,
} from './debug/debugOverlay.js';

const screen = document.getElementById('screen');

initInput();
initPlayer();

let last = performance.now();
let fpsEMA = 0;
const FPS_ALPHA = 0.12;

function loop(now) {
	const rawDt = (now - last) / 1000;
	const dt = Math.min(rawDt, 0.05);
	last = now;

	const instFps = rawDt > 0 ? 1 / rawDt : 0;
	fpsEMA = fpsEMA ? fpsEMA + FPS_ALPHA * (instFps - fpsEMA) : instFps;

	updatePlayer(dt, keys, map);
	render3D(screen, px, py, facing, map);

	if (debugHold) {
		showOverlay();
		renderOverlay(px, py, facing, map, fpsEMA);
	} else {
		hideOverlay();
	}

	requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

window.addEventListener('resize', resizeScreen);
resizeScreen();

// stretch button
const stretchBtn = document.getElementById('stretchToggle');
if (stretchBtn) {
	const syncLabel = () => {
		const on = getStretch();
		stretchBtn.textContent = `Stretch: ${on ? 'On' : 'Off'}`;
		stretchBtn.setAttribute('aria-pressed', String(on));
	};
	stretchBtn.addEventListener('click', () => {
		toggleStretch();
		resizeScreen();
		syncLabel();
	});
	syncLabel();
}

// normalize button
const normalizeBtn = document.getElementById('normalizeToggle');
if (normalizeBtn) {
	const syncLabel = () => {
		const on = getNormalize();
		normalizeBtn.textContent = `Normalize: ${on ? 'On' : 'Off'}`;
		normalizeBtn.setAttribute('aria-pressed', String(on));
	};
	normalizeBtn.addEventListener('click', () => {
		toggleNormalize();
		syncLabel();
	});
	syncLabel();
}

// fisheye button
const fisheyeBtn = document.getElementById('fisheyeToggle');
if (fisheyeBtn) {
	const syncLabel = () => {
		const on = getFisheye();
		fisheyeBtn.textContent = `Fisheye Fix: ${on ? 'On' : 'Off'}`;
		fisheyeBtn.setAttribute('aria-pressed', String(on));
	};
	fisheyeBtn.addEventListener('click', () => {
		toggleFisheye();
		syncLabel();
	});
	syncLabel();
}
