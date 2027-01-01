import { entries, palette } from './state.svelte';

export function importData() {
	const input = document.createElement('input');
	input.type = 'file';
	input.accept = '.json';

	input.onchange = () => {
		const file = input.files?.[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (e) => {
			try {
				const content = JSON.parse(String(e.target?.result));

				if (!content.palette || !content.entries) {
					alert('Invalid file format. Expected keys: palette, entries');
					return;
				}

				palette.length = 0;
				palette.push(...content.palette); // Only mutate palette since it's imported

				for (const key of Object.keys(entries)) delete entries[key];
				Object.assign(entries, content.entries); // Only mutate entries since it's imported
			} catch (error) {
				alert(`Error reading file: ${error}`);
			}
		};

		reader.readAsText(file);
	};

	input.click();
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
