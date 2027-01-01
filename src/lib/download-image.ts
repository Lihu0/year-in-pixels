import { toPng } from 'html-to-image';

export async function downloadImage() {
	await document.fonts.ready;

	const node = document.querySelector('main') as HTMLElement;
	if (!node) {
		alert('Could not find the main element to export.');
		return;
	}

	const dataUrl = await toPng(node, {
		cacheBust: true,
		pixelRatio: 2,
		filter: (el) => {
			if (!(el instanceof Element)) {
				return true;
			} else if (el.hasAttribute('data-no-export')) {
				return false;
			}
			return true;
		},
	});

	const a = document.createElement('a');
	a.href = dataUrl;
	a.download = 'year-in-pixels.png';
	a.click();
}
