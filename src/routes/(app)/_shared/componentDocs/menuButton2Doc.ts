import { makeExtendsComment } from './commonDoc';
import type { ComponentDoc } from './types';
import MenuButton2Playground from '../../_playgrounds/menubutton2/MenuButton2Playground.svelte';

export const menuButton2Doc: ComponentDoc = {
  name: 'MenuButton2',
  description: 'A button that opens and closes a menu.',
  comments: [
    makeExtendsComment('Button'),
    makeExtendsComment('HTMLButtonElement'),
    makeExtendsComment('Popover2')
  ],
  props: [
    {
      name: 'items',
      type: 'Snippet | undefined',
      default: 'undefined',
      comment: 'The items to display in the menu.'
    },
    {
      name: 'lightDismiss',
      type: 'boolean | null | undefined',
      default: 'true',
      comment:
        'When true, the menu closes when another element is clicked or focused. Also closes when another dropdown opens.'
    },
    {
      name: 'menuClass',
      type: 'string',
      default: "''",
      comment: 'Additional class names to apply to the menu.'
    },
    {
      name: 'open',
      type: 'boolean',
      bindable: true,
      default: 'false',
      comment: 'When true, the menu is open.'
    },
    {
      name: 'onClose',
      type: '(value: string) => void',
      comment: 'Called when the menu or a descendant menu is closed.'
    },
    {
      name: 'onOpen',
      type: '(value: string) => void',
      comment: 'Called when the menu or a descendant menu is opened.'
    },
    {
      name: 'onSelect',
      type: '(value: string) => void',
      comment: 'Called when a descendant menu item is selected.'
    },
    {
      name: 'value',
      type: 'string',
      default: 'undefined',
      comment: 'The value uniquely identifying this menu button as the root of the menu hierarchy.'
    }
  ],
  anatomy: `<Button class="sterling-menu-button-2">
  {@render children()}
</Button>

<Popover2>
  <Menu class={menuClass}>
    {@render items()}
  </Menu>
</Popover2>
`,
  usage: MenuButton2Playground
};
