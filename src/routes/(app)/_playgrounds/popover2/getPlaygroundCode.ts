import type { Popover2PlacementX, Popover2PlacementY } from '$lib/Popover2.types';

export const getPlaygroundCode = (props: {
  _class: string;
  popoverType: string;
  offsetX: number;
  offsetY: number;
  placementX: Popover2PlacementX;
  placementY: Popover2PlacementY;
  text: string;
}) => {
  const propList: string[] = [];

  propList.push(`id="ExamplePopover"`);

  if (props._class) {
    propList.push(`class="${props._class.trim()}"`);
  }

  propList.push(`{anchor}`);

  propList.push(`popover="${props.popoverType}"`);

  if (props.offsetX !== undefined) {
    propList.push(`offsetX="${props.offsetX}"`);
  }
  if (props.offsetY !== undefined) {
    propList.push(`offsetY="${props.offsetY}"`);
  }
  propList.push(`placementX="${props.placementX}"`);
  propList.push(`placementY="${props.placementY}"`);

  const propsText = propList.length > 0 ? `${propList.join(' ')}` : '';

  return `<script lang="ts">
  import { Popover2 } from '@geoffcox/sterling-svelte';

  let anchor = $state<HTMLDivElement>();
</script>

<div bind:this={anchor}>(anchor div)</div>

<Button popovertarget="ExamplePopover">Toggle</Button>

<Popover2 ${propsText}>
 ${props.text}
</Popover2>
`;
};
