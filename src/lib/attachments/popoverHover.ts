import type { Attachment } from 'svelte/attachments';

const isNodeDisabled = (node: HTMLElement): boolean => {
  return (
    ('disabled' in node && (node as HTMLButtonElement).disabled) ||
    node.getAttribute('aria-disabled') === 'true' ||
    !!node.closest('fieldset[disabled]')
  );
};

export const popoverHover = (
  popoverTarget: string,
  delayMilliseconds: number = 1000
): Attachment => {
  return (element) => {
    let delayShowTimeout: NodeJS.Timeout | undefined;
    let popover: HTMLElement | undefined;

    const show = () => {
      if (isNodeDisabled(element as HTMLElement)) {
        hide();
        return;
      }

      popover = popover || document.querySelector<HTMLElement>(`#${popoverTarget}`) || undefined;
      if (popover) {
        popover.showPopover({ source: element as HTMLElement });
      }
    };

    const hide = () => {
      delayShowTimeout && clearTimeout(delayShowTimeout);
      delayShowTimeout = undefined;
      if (popover) {
        popover.hidePopover();
      }
    };

    const delayShow = () => {
      if (delayMilliseconds === 0) {
        show();
      } else {
        delayShowTimeout && clearTimeout(delayShowTimeout);
        delayShowTimeout = setTimeout(() => {
          show();
        }, delayMilliseconds);
      }
    };

    element.addEventListener('pointerenter', delayShow, true);
    element.addEventListener('pointerleave', hide, true);

    return () => {
      popover = undefined;
      delayShowTimeout && clearTimeout(delayShowTimeout);
      element.removeEventListener('pointerenter', delayShow, true);
      element.removeEventListener('pointerleave', hide, true);
    };
  };
};
