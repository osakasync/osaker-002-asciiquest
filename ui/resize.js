import { COLS, ROWS } from '../config.js';

let stretch = true;
let chPerEmCache = null;

function measureChPerEm(el) {
	if (chPerEmCache) return chPerEmCache;
	const probe = document.createElement('span');
	probe.textContent = '0';
	const cs = getComputedStyle(el);
	probe.style.position = 'absolute';
	probe.style.visibility = 'hidden';
	probe.style.font = cs.font;
	probe.style.fontSize = '100px';
	document.body.appendChild(probe);
	const w = probe.getBoundingClientRect().width;
	document.body.removeChild(probe);
	chPerEmCache = w / 100;
	return chPerEmCache;
}

export function setStretch(on) {
	stretch = !!on;
}
export function toggleStretch() {
	stretch = !stretch;
	return stretch;
}
export function getStretch() {
	return stretch;
}

export function resizeScreen() {
	const screen = document.getElementById('screen');
	if (!screen) return;

	const viewW = window.innerWidth;
	const viewH = window.innerHeight;

	const chPerEm = measureChPerEm(screen);

	const fsFromH = viewH / ROWS;
	const fsFromW = viewW / (COLS * chPerEm);
	const fs = Math.max(1, Math.floor(Math.min(fsFromH, fsFromW)));

	screen.style.fontSize = fs + 'px';
	screen.style.lineHeight = fs + 'px';

	const contentW = Math.round(COLS * fs * chPerEm);
	const contentH = Math.round(ROWS * fs);
	screen.style.width = contentW + 'px';
	screen.style.height = contentH + 'px';

	if (stretch) {
		const sx = viewW / contentW;
		const sy = viewH / contentH;
		screen.style.transform = `scale(${sx}, ${sy})`;
	} else {
		screen.style.transform = '';
	}
}
