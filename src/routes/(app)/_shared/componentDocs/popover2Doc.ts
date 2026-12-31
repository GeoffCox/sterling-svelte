import type { ComponentDoc } from './types';
import Popover2Playground from '../../_playgrounds/popover2/Popover2Playground.svelte';
import { makeExtendsComment } from './commonDoc';

export const popover2Doc: ComponentDoc = {
  name: 'Popover 2',
  description: 'An element that floats above other content.',
  comments: [
    'Uses the w3c standard Popover API to place the popover on the top layer.',
    'This component manages CSS anchor-name and position-anchor properties to connect the specified anchor to the popover.',
    makeExtendsComment('HTMLDivElement')
  ],
  props: [
    {
      name: 'anchor',
      type: 'HTMLElement | null | undefined',
      default: 'undefined',
      comment: 'The element the popover uses to position itself.'
    },
    {
      name: 'invoker',
      type: 'HTMLElement | null | undefined',
      default: 'undefined',
      comment:
        'The element that controls opening/closing the popover. If the anchor is not specified, the invoker is used as the anchor.'
    },
    {
      name: 'offsetX',
      type: 'number',
      default: '0',
      comment: 'The how many pixels to move the popover left (negative) or right (positive).'
    },
    {
      name: 'offsetY',
      type: 'number',
      default: '0',
      comment: 'The how many pixels to move the popover up (negative) or down (positive).'
    },
    {
      name: 'open',
      type: 'boolean | null | undefined',
      bindable: true,
      default: 'false',
      comment: 'When true, the popover is open and visible.'
    },
    {
      name: 'placementX',
      type: 'Popover2PlacementX | undefined',
      default: "'left'",
      comment: 'How the popover should be placed horizontally relative to the anchor point.'
    },
    {
      name: 'placementY',
      type: 'Popover2PlacementY | undefined',
      default: "'left'",
      comment: 'How the popover should be placed vertically relative to the anchor point.'
    },
    {
      name: 'popover',
      type: "'auto' | 'manual' | 'hint' | null | undefined",
      default: 'auto',
      comment:
        "The popover attribute from the Popover API. Use 'auto' for light dismiss. Use 'hint' for tool tips."
    }
  ],
  types: [
    {
      name: 'Popover2PlacementX',
      definition: "'left | 'left-inside' | 'center' | 'stretch' | 'right-inside' | 'right'"
    },
    {
      name: 'Popover2PlacementY',
      definition: "'top' | 'top-inside' | 'center' | 'stretch' | 'bottom-inside' | 'bottom'"
    }
  ],
  anatomy: `<div 
  class="sterling-popover-2"
  data-placement-x="left"
  data-placement-y="top"
  popover="auto">
    <div class="content">
      {@render children?.()}
    </div>
</div>`,
  usage: Popover2Playground
};
