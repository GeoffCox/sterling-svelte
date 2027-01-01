<svelte:options runes={true} />

<script lang="ts">
  import Button from '$lib/Button.svelte';
  import Checkbox from '$lib/Checkbox.svelte';
  import Input from '$lib/Input.svelte';
  import Label from '$lib/Label.svelte';
  import ListItem from '$lib/ListItem.svelte';
  import Popover2 from '$lib/Popover2.svelte';
  import Select from '$lib/Select.svelte';
  import Slider from '$lib/Slider.svelte';
  import { onMount } from 'svelte';
  import VariantInput from '../../_shared/ClassInput.svelte';
  import Playground from '../Playground.svelte';
  import { getPlaygroundCode } from './getPlaygroundCode';
  import Radio from '$lib/Radio.svelte';
  import { POPOVER2_X_PLACEMENTS, POPOVER2_Y_PLACEMENTS } from '$lib/Popover2.constants';
  import type { Popover2PlacementX, Popover2PlacementY } from '$lib/Popover2.types';
  import { popoverHover } from '$lib';
  import type { HTMLAttributes } from 'svelte/elements';

  const POPOVER_TYPES = ['auto', 'manual', 'hint'];
  type PopoverType = HTMLAttributes<HTMLDivElement>['popover'];

  let _class = $state('');
  let popoverType = $state<PopoverType>('auto');
  let offsetX = $state(0);
  let offsetY = $state(0);
  let open = $state(false);
  let placementX: Popover2PlacementX = $state('left');
  let placementY: Popover2PlacementY = $state('top');
  let text = $state('sterling-svelte');
  let openOnHover = $state(false);
  let hoverDelayMilliseconds = $state(1000);

  let anchorElement = $state<HTMLDivElement | undefined>();
  let toggleButtonElement = $state<HTMLButtonElement | undefined | null>();

  let anchorTo = $state('anchor');

  let code = $derived(
    getPlaygroundCode({
      _class,
      popoverType: popoverType as string,
      offsetX,
      offsetY,
      placementX,
      placementY,
      text
    })
  );

  onMount(() => {
    toggleButtonElement = document.querySelector('#PopoverToggleButton');
  });
</script>

<Playground {code}>
  {#snippet component()}
    <div class="container">
      {#if openOnHover}
        <div
          class="anchor"
          bind:this={anchorElement}
          {@attach popoverHover('PlaygroundPopover', hoverDelayMilliseconds)}
        >
          (anchor div)
        </div>
      {:else}
        <div class="anchor" bind:this={anchorElement}>(anchor div)</div>
      {/if}
      <Button id="PopoverToggleButton" popovertarget="PlaygroundPopover">Show/Hide Popover</Button>
      <Popover2
        class={_class}
        id="PlaygroundPopover"
        anchor={anchorTo === 'anchor' ? anchorElement : undefined}
        invoker={anchorTo === 'invoker' ? toggleButtonElement : undefined}
        popover={popoverType}
        {offsetX}
        {offsetY}
        bind:open
        {placementX}
        {placementY}
      >
        <div class="popover-text">{text}</div>
      </Popover2>
    </div>
  {/snippet}
  {#snippet props()}
    <Checkbox bind:checked={open} disabled={anchorTo === 'popovertarget'}>open</Checkbox>
    <Label text="popover">
      <Select
        bind:selectedValue={() => popoverType as string, (v) => (popoverType = v as PopoverType)}
      >
        {#each POPOVER_TYPES as item (item)}
          <ListItem value={item}>{item}</ListItem>
        {/each}
      </Select>
    </Label>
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
    <div class="offset-sliders">
      <Label class="slider-label" text="offsetX" for="HorizontalOffsetSlider" />
      <div class="slider">
        <Slider
          id="HorizontalOffsetSlider"
          min={-100}
          max={100}
          precision={0}
          bind:value={offsetX}
        />
        <div>{offsetX}</div>
      </div>
      <Label class="slider-label" text="offsetY" for="VerticalOffsetSlider" />
      <div class="slider">
        <Slider id="VerticalOffsetSlider" min={-100} max={100} precision={0} bind:value={offsetY} />
        <div>{offsetY}</div>
      </div>
    </div>
    <VariantInput bind:class={_class} sterlingClasses={[]} />
  {/snippet}
  {#snippet tweaks()}
    <Label class="vertical" text="Anchor to">
      <div class="anchor-radios">
        <Radio name="anchorTo" bind:group={anchorTo} value="anchor">Anchor div (via anchor)</Radio>
        <Radio name="anchorTo" bind:group={anchorTo} value="invoker"
          >Toggle button (via invoker)</Radio
        >
        <Radio name="anchorTo" bind:group={anchorTo} value="popovertarget"
          >Toggle button (via popovertarget)</Radio
        >
      </div>
    </Label>
    <Label text="popover (text)">
      <Input bind:value={text} />
    </Label>
    <Checkbox bind:checked={openOnHover}
      >Open on anchor div hover (popoverHover attachment)</Checkbox
    >
    <div class="offset-sliders">
      <Label class="slider-label" text="Hover delay (ms)" for="HoverDelaySlider" />
      <div class="slider">
        <Slider
          id="HoverDelaySlider"
          min={0}
          max={3000}
          precision={0}
          bind:value={hoverDelayMilliseconds}
        />
        <div>{hoverDelayMilliseconds}</div>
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

  .offset-sliders {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto;
    align-items: start;
    justify-items: start;
    row-gap: 1em;
  }

  .offset-sliders :global(.slider-label) {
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

  .anchor-radios {
    display: flex;
    flex-direction: column;
    row-gap: 0.5em;
  }
</style>
