import type { Popover2PlacementX, Popover2PlacementY } from './Popover2.types';

export const getPositionArea = (xPlacement: Popover2PlacementX, yPlacement: Popover2PlacementY) => {
  let positionAreaX: string = xPlacement;
  let positionAreaY: string = yPlacement;

  switch (xPlacement) {
    case 'left-inside':
      positionAreaX = 'span-right';
      break;
    case 'right-inside':
      positionAreaX = 'span-left';
      break;
    case 'stretch':
      positionAreaX = 'span-all';
      break;
    default:
      break;
  }

  switch (yPlacement) {
    case 'top-inside':
      positionAreaY = 'span-bottom';
      break;
    case 'bottom-inside':
      positionAreaY = 'span-top';
      break;
    case 'stretch':
      positionAreaY = 'span-all';
      break;
    default:
      break;
  }

  return `${positionAreaY} ${positionAreaX}`;
};
