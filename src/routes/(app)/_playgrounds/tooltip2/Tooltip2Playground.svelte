<svelte:options runes={true} />

<script lang="ts">
  import Checkbox from '$lib/Checkbox.svelte';
  import Input from '$lib/Input.svelte';
  import Label from '$lib/Label.svelte';
  import ListItem from '$lib/ListItem.svelte';
  import Popover2 from '$lib/Popover2.svelte';
  import Select from '$lib/Select.svelte';
  import Slider from '$lib/Slider.svelte';
  import Playground from '../Playground.svelte';
  import { getPlaygroundCode } from './getPlaygroundCode';
  import { POPOVER2_X_PLACEMENTS, POPOVER2_Y_PLACEMENTS } from '$lib/Popover2.constants';
  import type { Popover2PlacementX, Popover2PlacementY } from '$lib/Popover2.types';
  import { popoverHover } from '$lib';
  import type { HTMLAttributes } from 'svelte/elements';

  let _class = $state('');
  let offsetX = $state(0);
  let offsetY = $state(0);
  let open = $state(false);
  let placementX: Popover2PlacementX = $state('left');
  let placementY: Popover2PlacementY = $state('top');
  let text = $state('sterling-svelte');
  let delayMilliseconds = $state(1000);

  let code = $derived(
    getPlaygroundCode({
      _class,
      delayMilliseconds,
      popoverType: 'hint',
      offsetX,
      offsetY,
      placementX,
      placementY,
      text
    })
  );
</script>

<Playground {code}>
  {#snippet component()}
    <div class="container">
      <div class="anchor" {@attach popoverHover('PlaygroundPopover', delayMilliseconds)}>
        (anchor div)
      </div>
      <Popover2
        class={_class}
        id="PlaygroundPopover"
        popover="hint"
        {offsetX}
        {offsetY}
        {placementX}
        {placementY}
      >
        <div class="popover-text">{text}</div>
      </Popover2>
    </div>
  {/snippet}
  {#snippet props()}
    <Label text="placementX">
      <Select bind:selectedValue={placementX}>
        {#each POPOVER2_X_PLACEMENTS as positionItem (positionItem)}
          <ListItem value={positionItem}>{positionItem}</ListItem>
        {/each}
      </Select>
    </Label>
    <Label text="placementY">
      <Select bind:selectedValue={placementY}>
        {#each POPOVER2_Y_PLACEMENTS as positionItem (positionItem)}
          <ListItem value={positionItem}>{positionItem}</ListItem>
        {/each}
      </Select>
    </Label>
  {/snippet}
  {#snippet tweaks()}
    <Label text="popover (text)">
      <Input bind:value={text} />
    </Label>

    <div class="sliders">
      <Label class="slider-label" text="Delay (ms)" for="HoverDelaySlider" />
      <div class="slider">
        <Slider
          id="HoverDelaySlider"
          min={0}
          max={3000}
          precision={0}
          bind:value={delayMilliseconds}
        />
        <div>{delayMilliseconds}</div>
      </div>
    </div>
  {/snippet}
</Playground>

<style>
  .container {
    overflow: none;
    display: grid;
    grid-template-rows: auto auto 1fr;
    justify-items: center;
    row-gap: 1em;
  }

  .anchor {
    margin: 100px;
    padding: 1em;
    background-color: var(--stsv-common__background-color--secondary);
    min-width: 300px;
    min-height: 150px;
    display: grid;
    place-items: center;
    align-items: center;
  }

  .popover-text {
    color: var(--stsv-common__color);
    padding: 0.25em;
    height: fit-content;
    justify-items: center;
    align-items: center;
    text-align: center;
  }

  :global(.sterling-popover-2:not(.callout) .popover-text) {
    background-color: var(--stsv-common__background-color);
    border: 1px solid var(--stsv-common__border-color);
    color: var(--stsv-common__color);
  }

  :global(.sterling-label.slider-label) {
    align-items: start;
  }

  .sliders {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto;
    align-items: start;
    justify-items: start;
    row-gap: 1em;
  }

  .sliders :global(.slider-label) {
    margin-top: 0.25em;
  }

  .slider {
    display: grid;
    grid-template-rows: auto auto;
    justify-items: center;
    font-size: 0.8em;
  }

  .slider :global(.sterling-slider) {
    width: 200px;
  }
</style>
