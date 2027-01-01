import type { Popover2PlacementX, Popover2PlacementY } from '$lib/Popover2.types';

export const getPlaygroundCode = (props: {
  _class: string;
  delayMilliseconds: number;
  popoverType: string;
  offsetX: number;
  offsetY: number;
  placementX: Popover2PlacementX;
  placementY: Popover2PlacementY;
  text: string;
}) => {
  const propList: string[] = [];

  propList.push(`id="MyTooltip"`);

  if (props._class) {
    propList.push(`class="${props._class.trim()}"`);
  }

  propList.push(`popover="${props.popoverType}"`);
  propList.push(`placementX="${props.placementX}"`);
  propList.push(`placementY="${props.placementY}"`);

  const propsText = propList.length > 0 ? `${propList.join(' ')}` : '';

  return `<script lang="ts">
  import { Popover2 } from '@geoffcox/sterling-svelte';
</script>

<div {@attach popoverHover("MyTooltip", ${props.delayMilliseconds})}>(anchor div)</div>

<Popover2 ${propsText}>
 ${props.text}
</Popover2>
`;
};
