<svelte:options runes={true} />

<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import Link from '$lib/Link.svelte';

  type NavItem = {
    name: string;
    url: string;
  };

  type NavSection = {
    name: string;
    items: NavItem[];
  };

  const sections: NavSection[] = [
    {
      name: 'GETTING STARTED',
      items: [
        {
          name: 'Overview',
          url: '/'
        },
        {
          name: 'Installation',
          url: '/topics/install'
        },
        {
          name: 'Sterling Theme',
          url: '/topics/theme'
        },
        {
          name: 'Architecture',
          url: '/topics/architecture'
        },
        {
          name: 'Migration from v1',
          url: '/topics/migration-from-v1'
        },
        {
          name: 'Change Log',
          url: '/topics/changelog'
        }
      ]
    },
    {
      name: 'COMPONENTS',
      items: [
        { name: 'Autocomplete', url: '/components/autocomplete' },
        { name: 'Button', url: '/components/button' },
        { name: 'Callout', url: '/components/callout' },
        { name: 'Checkbox', url: '/components/checkbox' },
        { name: 'Dialog', url: '/components/dialog' },
        { name: 'Dropdown', url: '/components/dropdown' },
        { name: 'Input', url: '/components/input' },
        { name: 'Label', url: '/components/label' },
        { name: 'Link', url: '/components/link' },
        { name: 'List', url: '/components/list' },
        { name: 'ListItem', url: '/components/listitem' },
        { name: 'Menu', url: '/components/menu' },
        { name: 'MenuBar', url: '/components/menubar' },
        { name: 'MenuButton', url: '/components/menubutton' },
        { name: 'MenuItem', url: '/components/menuitem' },
        { name: 'MenuSeparator', url: '/components/menuseparator' },
        { name: 'Pagination', url: '/components/pagination' },
        { name: 'Popover', url: '/components/popover' },
        { name: 'Progress', url: '/components/progress' },
        { name: 'Radio', url: '/components/radio' },
        { name: 'RangeSlider', url: '/components/rangeslider' },
        { name: 'Select', url: '/components/select' },
        { name: 'Slider', url: '/components/slider' },
        { name: 'Splitter', url: '/components/splitter' },
        { name: 'Switch', url: '/components/switch' },
        { name: 'Tab', url: '/components/tab' },
        { name: 'TabList', url: '/components/tablist' },
        { name: 'TextArea', url: '/components/textarea' },
        { name: 'Tooltip', url: '/components/tooltip' },
        { name: 'Tree', url: '/components/tree' },
        { name: 'TreeChevron', url: '/components/treechevron' },
        { name: 'TreeItem', url: '/components/treeitem' }
      ]
    },
    {
      name: 'PREVIEW COMPONENTS',
      items: [
        { name: 'Autocomplete2', url: '/components/autocomplete2' },
        { name: 'Dropdown2', url: '/components/dropdown2' },
        { name: 'MenuBar2', url: '/components/menubar2' },
        { name: 'MenuButton2', url: '/components/menubutton2' },
        { name: 'MenuItem2', url: '/components/menuitem2' },
        { name: 'Popover2', url: '/components/popover2' },
        { name: 'Callout2', url: '/components/callout2' },
        { name: 'Tooltip2', url: '/components/tooltip2' },
        { name: 'Select2', url: '/components/select2' }
      ]
    },
    {
      name: 'INFRASTRUCTURE',
      items: [
        { name: 'Actions', url: '/topics/actions' },
        { name: 'Attachments', url: '/topics/attachments' },
        { name: 'Media Queries', url: '/topics/mediaqueries' }
      ]
    }
  ];
</script>

<div class="nav">
  {#each sections as section (section.name)}
    <div class="section">
      <div class="section-name">{section.name}</div>
      <div class="items">
        {#each section.items as item (item.name)}
          {#if page.url.pathname === item.url}
            <Link href={`${base}${item.url}`}>{item.name}</Link>
          {:else}
            <Link class="ghost" href={`${base}${item.url}`}>{item.name}</Link>
          {/if}
        {/each}
      </div>
    </div>
  {/each}
</div>

<style>
  .section:not(:first-child) {
    padding-top: 2em;
  }
  .section-name {
    font-size: 0.8em;
  }

  .section .items {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding-left: 0.5em;
    padding-top: 0.5em;
    font-size: 0.9em;
  }

  .section :global(a) {
    display: block;
  }
</style>
