import type { HTMLAttributes } from 'svelte/elements';
import type {
  POPOVER2_DISMISS_TYPES,
  POPOVER2_X_PLACEMENTS,
  POPOVER2_Y_PLACEMENTS
} from './Popover2.constants';

type Popover2PlacementXTuple = typeof POPOVER2_X_PLACEMENTS;
export type Popover2PlacementX = Popover2PlacementXTuple[number];

type Popover2PlacementYTuple = typeof POPOVER2_Y_PLACEMENTS;
export type Popover2PlacementY = Popover2PlacementYTuple[number];

export type Popover2Props = HTMLAttributes<HTMLDivElement> & {
  anchor?: HTMLElement | null;
  invoker?: HTMLElement | null;
  offsetX?: number;
  offsetY?: number;
  open?: boolean | null;
  placementX?: Popover2PlacementX;
  placementY?: Popover2PlacementY;
};
