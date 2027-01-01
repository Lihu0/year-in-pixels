<script lang="ts">
	import { entries, palette } from '../lib/state.svelte';

	let {
		selectedCell = $bindable(null),
	}: {
		selectedCell: string | null;
	} = $props();

	let dialog: HTMLDialogElement;

	$effect(() => {
		if (!dialog) return;

		if (selectedCell !== null && !dialog.open) dialog.showModal();
		if (selectedCell === null && dialog.open) dialog.close();
	});
</script>

<dialog
	class="border-graphite fixed top-[calc(anchor(top)+5px)] left-[calc(anchor(left)+5px)] border-2 bg-white outline-none [position-anchor:--selected-cell] backdrop:bg-transparent"
	onclick={(e) => {
		if (e.target === e.currentTarget) selectedCell = null;
	}}
	bind:this={dialog}
>
	<div class="grid grid-cols-1 gap-1 p-2 select-none min-[350px]:grid-cols-2 sm:grid-cols-3">
		{#each palette as paletteValue, i}
			<button
				type="button"
				class="border-graphite size-8 cursor-pointer border-2 transition-opacity outline-none hover:opacity-75"
				style:background={paletteValue.color}
				title={paletteValue.label}
				onclick={() => {
					// biome-ignore lint/style/noNonNullAssertion: selectedCell is guaranteed exist, since the dialog is only open when a cell is selected
					entries[selectedCell!] = i;
					selectedCell = null;

					if (Object.keys(entries).length >= 7) void navigator.storage.persist();
				}}
			></button>
		{/each}

		<button
			type="button"
			class="border-graphite relative size-8 cursor-pointer border-2 transition-opacity outline-none hover:opacity-75"
			style:background="transparent"
			title="Clear"
			onclick={() => {
				// biome-ignore lint/style/noNonNullAssertion: selectedCell is guaranteed exist, since the dialog is only open when a cell is selected
				delete entries[selectedCell!];
				selectedCell = null;
			}}
		>
			<svg class="absolute inset-0 size-full" aria-hidden="true">
				<line x1="0" y1="0" x2="100%" y2="100%" stroke="red" stroke-width="2"></line>
			</svg>
		</button>
	</div>
</dialog>
