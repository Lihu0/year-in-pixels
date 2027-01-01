<script lang="ts">
	import FileDown from '@lucide/svelte/icons/file-down';
	import FileUp from '@lucide/svelte/icons/file-up';
	import FolderGit2 from '@lucide/svelte/icons/folder-git-2';
	import ImageDown from '@lucide/svelte/icons/image-down';
	import Info from '@lucide/svelte/icons/info';

	import { downloadImage } from '../download-image';
	import { exportData, importData } from '../import-export';

	import InfoDialog from './InfoDialog.svelte';
</script>

<div class="flex w-full justify-end gap-2">
	<button
		class="cursor-pointer"
		title="Information"
		type="button"
		aria-label="Information"
		command="show-modal"
		commandfor="info-dialog"
	>
		<Info />
	</button>
	<a
		title="See source code on GitHub"
		aria-label="See source code on GitHub"
		href="https://github.com/Lihu0/year-in-pixels"
		target="_blank"
		rel="noopener noreferrer"
	>
		<FolderGit2 />
	</a>
	<button
		class="cursor-pointer"
		title="Download as image"
		aria-label="Download as image"
		type="button"
		onclick={downloadImage}
	>
		<ImageDown />
	</button>
	<button
		class="cursor-pointer"
		title="Import JSON"
		aria-label="Import JSON"
		type="button"
		onclick={importData}
	>
		<FileUp />
	</button>
	<button
		class="cursor-pointer"
		title="Export JSON"
		aria-label="Export JSON"
		type="button"
		onclick={exportData}
	>
		<FileDown />
	</button>
</div>

<InfoDialog />
