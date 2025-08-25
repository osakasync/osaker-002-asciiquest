const minimap = document.getElementById('minimap');
const stats = document.getElementById('stats');

const FLIP_MINIMAP_Y = true;

export function showOverlay() {
	if (minimap) minimap.style.display = 'block';
	if (stats) stats.style.display = 'block';
}
export function hideOverlay() {
	if (minimap) minimap.style.display = 'none';
	if (stats) stats.style.display = 'none';
}

export function renderOverlay(px, py, facing, map, fps) {
	if (!minimap || !stats || !map || !map.length) return;

	const H = map.length,
		W = map[0].length;

	const lines = [];
	for (let row = 0; row < H; row++) {
		const ySrc = FLIP_MINIMAP_Y ? row : H - 1 - row;
		const line = map[ySrc].map((v) => (v ? '#' : '·')).join('');
		lines.push(line);
	}

	const toDisplayRow = (cy) => (FLIP_MINIMAP_Y ? H - 1 - cy : cy);

	const cx = Math.floor(px);
	const cy = Math.floor(py);
	const pr = toDisplayRow(cy);
	if (pr >= 0 && pr < H && cx >= 0 && cx < W) {
		const a = ((facing % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
		const arrow = ['→', '↗', '↑', '↖', '←', '↙', '↓', '↘'][
			Math.round(a / (Math.PI / 4)) % 8
		];
		const arr = lines[pr].split('');
		arr[cx] = arrow; // arrow presenting the player and his look angle
		lines[pr] = arr.join('');
	}

	minimap.textContent = lines.join('\n');

	const deg = ((facing * 180) / Math.PI).toFixed(1);
	const fpsText = (fps ?? 0).toFixed(1);
	const msText = fps ? (1000 / fps).toFixed(1) : '—';
	stats.innerHTML =
		`x=${px.toFixed(2)}<br>` +
		`y=${py.toFixed(2)}<br>` +
		`θ=${deg}°<br>` +
		`map=${W}×${H}<br>` +
		`fps=${fpsText} (${msText} ms)`;
}
