export const keys = Object.create(null);
export let debugHold = false;

export function initInput() {
	window.addEventListener('keydown', (e) => {
		if (
			[
				'ArrowLeft',
				'ArrowRight',
				'ArrowUp',
				'ArrowDown',
				'Space',
				'Tab',
			].includes(e.code)
		)
			e.preventDefault();
		keys[e.code] = true;
		if (e.code === 'Tab') debugHold = true;
	});
	window.addEventListener('keyup', (e) => {
		keys[e.code] = false;
		if (e.code === 'Tab') {
			e.preventDefault();
			debugHold = false;
		}
	});
}
