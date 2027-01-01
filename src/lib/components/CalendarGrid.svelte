<script lang="ts">
	import { entries, palette, year } from '../state.svelte';

	import CellValueDialog from './CellValueDialog.svelte';

	const months = Array.from({ length: 12 }, (_, i) => i + 1);
	const days = Array.from({ length: 31 }, (_, i) => i + 1);

	let selectedCell = $state<string | null>(null);
</script>

<table class="border-collapse">
	<thead>
		<tr>
			<th></th>
			{#each months as month}
				<th class="text-xs">{month}</th>
			{/each}
		</tr>
	</thead>

	<tbody>
		{#each days as day}
			<tr>
				<th class="pr-1.5 text-xs">{day}</th>
				{#each months as month}
					{#if day <= Temporal.PlainYearMonth.from({ year: year.value, month }).daysInMonth}
						{const date = $derived(Temporal.PlainDate.from({ year: year.value, month, day }))}
						{const key = $derived(date.toString())}

						<td
							class="size-4 border-2 sm:size-5"
							style:background={palette[entries[key]]?.color}
							style:anchor-name={key === selectedCell ? '--selected-cell' : null}
							title={palette[entries[key]]?.label}
							onclick={() => {
								selectedCell = key;
							}}
						></td>
					{:else}
						<td></td> <!-- Necessary for table alignment-->
					{/if}
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<CellValueDialog bind:selectedCell />
