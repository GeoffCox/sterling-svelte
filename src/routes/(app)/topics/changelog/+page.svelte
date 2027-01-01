<div class="topic-page">
  <h1>Changelog</h1>

  <h2>2.0.27</h2>

  <ul>
    <li>
      Popover2 et al. - refactor for Popover API compatible positioning. Breaking changes in preview
      components.
    </li>
  </ul>

  <h2>2.0.26</h2>
  <ul>
    <li>Select, Select2 - fixed bug in focus on close logic.</li>
  </ul>

  <h2>2.0.25</h2>
  <ul>
    <li>Select, Select2 - fixed bug in reactive selectedValue state.</li>
  </ul>

  <h2>2.0.24</h2>
  <ul>
    <li>Splitter - added support for not passing primary or secondary</li>
  </ul>

  <h2>2.0.23</h2>
  <ul>
    <li>MenuBar - Fixed bug introduced with reactivity warning fix</li>
    <li>MenuButton - Fixed bug introduced with reactivity warning fix</li>
    <li>MenuItem - Fixed bug introduced with reactivity warning fix</li>
    <li>MenuItem2 - Fixed bug introduced with reactivity warning fix</li>
    <li>MenuButton - Fixed bug introduced with reactivity warning fix</li>
  </ul>

  <h2>2.0.22</h2>
  <ul>
    <li>(Multiple) - Fixed to remove a warning about reactivity</li>
    <li>Updated colorScheme action and ColorSchemeSlider to work properly with lighningcss.</li>
  </ul>

  <h2>2.0.21 / 2.0.20</h2>
  <ul>
    <li>Added RangeSlider</li>
  </ul>

  <h2>2.0.19</h2>
  <ul>
    <li>Updated Dropdown2 and MenuButton2 with more control over the popover.</li>
    <li>Added docs for MenuItem2</li>
  </ul>

  <h2>2.0.18</h2>
  <h3>PREVIEW - Popover2</h3>
  <ul>
    <li>Uses the browser Popover API rather than floating-ui</li>
    <li>
      Autocomplete2, Dropdown2, MenuBar2, MenuButton2, Popover2/Callout, Popover2/Tooltip, and
      Select2 are versions of these components that use Popover2.
    </li>
  </ul>
  <h3>Dependency Updates</h3>
  <ul>
    <li>Updated to latest Svelte 5.56.4</li>
    <li>Updated associated Svelte related dependencies and tools</li>
    <li>Updated to Typescript 6</li>
  </ul>

  <h2>2.0.17</h2>
  <h3>Dialog</h3>
  <ul>
    <li>Removed form element. It interfered with Dialog when within an existing form.</li>
  </ul>
  <h3>Select</h3>
  <ul>
    <li>Fixed issue where placement hint was missing on the Popover.</li>
  </ul>

  <h2>2.0.16</h2>
  <h3>Slider</h3>
  <ul>
    <li>Fixed issue onChange not raised when value is zero.</li>
  </ul>

  <h2>2.0.15</h2>
  <h3>Radio</h3>
  <ul>
    <li>Fixed issue with bind:group not working when nested in custom component.</li>
  </ul>

  <h2>2.0.14</h2>
  <h3>Radio</h3>
  <ul>
    <li>Reverted previous fix.</li>
    <li>Fixed issue with checked being bound rather than just initial value.</li>
    <li>Fixed issue with checked class not being in sync with group and value.</li>
  </ul>
  <h3>Slider</h3>
  <ul>
    <li>Added support for value to be undefined.</li>
    <li>Add CSS support with no-value class applied when value is undefined.</li>
  </ul>

  <h2>2.0.13</h2>
  <h3>Radio</h3>
  <ul>
    <li>Fixed issue with checked class not being in sync with group and value.</li>
  </ul>

  <h2>2.0.12</h2>
  <h3>Splitter</h3>
  <ul>
    <li>Added Splitter component to allow dynamic resizing of 2 panes.</li>
  </ul>

  <h2>2.0.11</h2>
  <h3>Checkbox</h3>
  <ul>
    <li>Fixed disabled mistakenly bindable. Changed not bindable.</li>
    <li>Added using-keyboard conditional class to Slider.</li>
    <li>Fix display issue in Pagination when item count is zero.</li>
    <li>Deprecated disable on Progress as it is not interactive.</li>
  </ul>

  <h2>2.0.10</h2>
  <h3>Slider</h3>
  <ul>
    <li>Fixed bugs with keyboard arrow keys not properly handling reverse.</li>
  </ul>

  <h2>2.0.9</h2>
  <h3>Slider</h3>
  <ul>
    <li>
      Added reverse property. When true the directon of the slider from min to max is reversed.
    </li>
  </ul>

  <h2>2.0.8</h2>
  <h3>Radio</h3>
  <ul>
    <li>Fixed bug with checked being initially set on hidden input.</li>
  </ul>

  <h2>2.0.7</h2>
  <h3>Slider</h3>
  <ul>
    <li>Removed unnecessary min/max clamping</li>
    <li>Fixed to immediately ensure valid value on component instantiation</li>
  </ul>
  <h3>Tooltip</h3>
  <ul>
    <li>Added missing onOpen event</li>
  </ul>

  <h2>2.0.6</h2>
  <h3>Autocomplete *NEW*</h3>
  <ul>
    <li>Added Autocomplete component</li>
  </ul>
  <h3>Label</h3>
  <ul>
    <li>Added optional form validation to set message and class.</li>
    <li>Added optional form validation to show required indicator.</li>
  </ul>
  <h3>Component Props</h3>
  <ul>
    <li>Exported all component props types to allow for better composition outside the library.</li>
  </ul>

  <h2>2.0.5</h2>
  <h3>TextArea</h3>
  <ul>
    <li>Removed empty string default for value to support undefined.</li>
  </ul>
  <h3>Tooltip</h3>
  <ul>
    <li>Fixed issue with mouse leave debounce.</li>
  </ul>
  <h3>Label</h3>
  <ul>
    <li>Moved tooltip upwards from required indicator to avoid mouse hover conflicts.</li>
    <li>Added sterling-label-tooltip class to requiredReason tooltip to support styling.</li>
  </ul>

  <h2>2.0.4</h2>
  <h3>ColorScheme Action (NEW)</h3>
  <ul>
    <li>Added colorScheme action to support sterling-svelte-themes 2.0.</li>
    <li>Deprecated applyLightDarkMode action.</li>
  </ul>

  <h2>2.0.3</h2>
  <p>
    <b>No breaking changes</b> where props and classes were added, existing ones were not removed.
  </p>
  <h3>Dropdown</h3>
  <ul>
    <li>
      Fixed snippets to account for the value being clickable.
      <ul>
        <li>button -&gt; icon</li>
        <li>buttonIcon -&gt; icon</li>
      </ul>
    </li>
    <li>Added class="icon" to the icon.</li>
    <li>
      Improved classes for content.
      <ul>
        <li>sterling-dropdown-popup-content -&gt; sterling-dropdown-content</li>
      </ul>
    </li>
  </ul>
  <h3>MenuItem</h3>
  <ul>
    <li>
      Added snippet support to text and shortcut props.
      <ul>
        <li>text: string | Snippet</li>
        <li>shortcut: string | Snippet</li>
      </ul>
    </li>
    <li>Ensured each child div is present in MenuItem's default item.</li>
    <li>
      Added class="default-item" to MenuItem's default item.
      <ul>
        <li>sterling-menu-item-display -&gt; default-item</li>
      </ul>
    </li>
  </ul>
  <h3>Pagination *NEW*</h3>
  <ul>
    <li>Added Pagination component</li>
  </ul>
  <h3>Select</h3>
  <ul>
    <li>
      Fixed snippets to account for the value being clickable.
      <ul>
        <li>buttonSnippet -&gt; icon</li>
        <li>valueSnippet -&gt; value</li>
      </ul>
    </li>
    <li>
      Added string support to the value prop.
      <ul>
        <li>value: string | Snippet</li>
      </ul>
    </li>
    <li>
      Improved classes for content.
      <ul>
        <li>sterling-select-popup-content -&gt; sterling-select-content</li>
      </ul>
    </li>
  </ul>
  <h3>Slider</h3>
  <ul>
    <li>Fixed thumb from starting a drag operation when dragged perpendicular to the slider.</li>
  </ul>
  <h3>Tooltip</h3>
  <ul>
    <li>Added sterling-tooltip-callout class to allow styling of the callout.</li>
  </ul>
  <h3>Documentation</h3>
  <ul>
    <li>Better described the HTML structure with classes in anatomy section for each component.</li>
  </ul>
  <h3>Other changes</h3>
  <ul>
    <li>Deprecated idGenerator in favor of $props.id()</li>
    <li>Deprecated the extraClass action in favor of built-in clsx class merging</li>
    <li>Removed some leftover console.log and $inspect calls from debugging</li>
  </ul>

  <h2>2.0.2 (Bad version)</h2>
  <p>The build script failed and a empty version was published.</p>

  <h2>2.0.1</h2>
  <p>2.x release from main branch</p>

  <h2>2.0.0</h2>
  <h3>Breaking changes due to converting to Svelte 5</h3>
  <ul>
    <li>Removed variant prop from all components. Instead, class prop is used.</li>
    <li>Event handlers (e.g. on:select) are now callbacks in props (e.g. onSelect).</li>
    <li>Slots are now snippets. The children snippet prop is used instead of default slot.</li>
    <li>
      Some HTML structure and class names were changed in components based on prop/snippet changes.
    </li>
    <li>
      Context property types are plain values (e.g. string, boolean) rather than stores. Context
      objects are implemented with getters and setters when supporting property change detection is
      needed.
    </li>
    <li>
      Props that were previously <code>boolean</code> are expanded to
      <code>boolean | null | undefined</code>
    </li>
  </ul>
  <h3>Other changes</h3>
  <ul>
    <li>The Sterling theme was moved to a separate package: @geoffcox/sterling-svelte-themes.</li>
    <li>
      The ColorPicker and associated components were removed. In the future, they will be included
      in a separate package to avoid the tinycolor dependency in this library.
    </li>
  </ul>
  <h3>Component specific changes</h3>
  <ul>
    <li>Label: status property removed.</li>
    <li>Label: vertical property removed.</li>
    <li>MenuItemDisplay: removed. Built in to MenuItem as default content.</li>
    <li>Progress: status property removed.</li>
    <li>Switch: offText and offLabel combined into offLabel snippet.</li>
    <li>Switch: onText and onLabel combined into onLabel snippet.</li>
    <li>TreeItem: icon snippet added.</li>
    <li>TreeItemDisplay: removed. Built in to TreeItem as default content.</li>
  </ul>
</div>

<!-- TODO 
 Progress - orientation -> vertical
 Select - needs buttonIcon snippet
 -->

<style>
  .topic-page {
    max-width: 900px;
  }
</style>
