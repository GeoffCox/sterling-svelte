// Svelte has a bug where it will think some Svelte code within string literals is code

// when placed within a .svelte file.  They are placed here as a workaround.
export const preBlocks = {
  popoverHover: `<script lang="ts">
  import { popoverHover } from '@geoffcox/sterling-svelte';
</script>

<div {@attach popoverHover=('MyPopover',750)}>
  <!-- content here -->
</div>
<Popover2 id="MyPopover">
  <!-- content here -->
</Popover2>
`
};
