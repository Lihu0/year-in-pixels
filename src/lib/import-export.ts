import { entries, palette } from './state.svelte';

export async function importData() {
	const input = document.createElement('input');
	input.type = 'file';
	input.accept = '.json';

	const file = await new Promise<File | null>((resolve) => {
		input.onchange = () => resolve(input.files?.[0] ?? null);
		input.oncancel = () => resolve(null);

		input.click();
	});

	if (!file) {
		return;
	}

	try {
		const content = JSON.parse(await file.text());

		if (!Array.isArray(content.palette) || !content.entries) {
			throw new Error('Invalid file format.');
		}

		palette.splice(0, palette.length, ...content.palette);

		for (const key of Object.keys(entries)) {
			delete entries[key];
		}
		Object.assign(entries, content.entries);
	} catch (error) {
		alert(`Error importing file: ${error}`);
	}
}

export function exportData() {
	const data = {
		palette: palette,
		entries: entries,
	};

	try {
		const blob = new Blob([JSON.stringify(data, null, 2)], {
			type: 'application/json',
		});
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');

		a.href = url;
		a.download = 'year-in-pixels-export.json';
		a.click();
		URL.revokeObjectURL(url);
	} catch (error) {
		alert(`Error exporting data: ${error}`);
	}
}
