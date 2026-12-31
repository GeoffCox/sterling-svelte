<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { on } from 'svelte/events';

  import type { Popover2Props } from './Popover2.types';
  import { getPositionArea } from './popover2.utils';

  let {
    anchor,
    children,
    class: _class,
    invoker,
    offsetX = 0,
    offsetY = 0,
    open = $bindable(),
    placementX = 'left',
    placementY = 'top',
    ...rest
  }: Popover2Props = $props();

  const anchorId = $props.id();
  const anchorIdent = `--anchor-${anchorId}`;

  let popoverElement = $state<HTMLDivElement | undefined>();

  let positionArea = $derived(getPositionArea(placementX, placementY));

  // show/hide the popover
  $effect(() => {
    if (popoverElement) {
      if (open) {
        // in case anchor-name got cleared, set it again
        const untrackedAnchor = untrack(() => anchor);
        setAnchorName(untrackedAnchor);
        invoker ? popoverElement.showPopover({ source: invoker }) : popoverElement.showPopover();
      } else {
        popoverElement?.hidePopover();
      }
    }
  });

  let setAnchorNameElement: HTMLElement | undefined;

  const setAnchorName = (element?: HTMLElement | null) => {
    if (setAnchorNameElement && setAnchorNameElement !== element) {
      setAnchorNameElement.style.removeProperty('anchor-name');
    }
    if (element && element.style.anchorName !== anchorIdent) {
      element.style.anchorName = anchorIdent;
      setAnchorNameElement = element;
    }
  };

  // keep the anchor-name set on the anchor
  $effect(() => {
    setAnchorName(anchor);
  });

  onMount(() => {
    let offToggleEvent: () => void;
    if (popoverElement) {
      // keep open in sync with popover state
      offToggleEvent = on(popoverElement, 'toggle', (event) => {
        open = event.newState === 'open';
      });
    }

    return () => {
      if (setAnchorNameElement) {
        setAnchorNameElement.style.removeProperty('anchor-name');
      }

      offToggleEvent?.();
    };
  });

  //#region CSS variables

  let anchorIdentCssVar = $derived(`--anchor-ident:${anchorIdent};`);
  let positionAreaCssVar = $derived(`--position-area:${positionArea};`);

  let offsetXCssVar = $derived(`--offset-x:${offsetX}px;`);
  let offsetYCssVar = $derived(`--offset-y:${offsetY}px;`);
  let popoverStyle = $derived(
    `${anchorIdentCssVar} ${positionAreaCssVar} ${offsetXCssVar} ${offsetYCssVar}`
  );

  //#endregion
</script>

<div
  class={['sterling-popover-2', anchor && !invoker ? 'has-anchor-ident' : '', _class]}
  popover="auto"
  style={popoverStyle}
  {...rest}
  bind:this={popoverElement}
  data-y-placement={placementY}
  data-x-placement={placementX}
>
  <div class="content">
    {@render children?.()}
  </div>
</div>
