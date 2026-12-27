// The nav tree, shared by the sidebar and the search box so a new page shows up in both.
export type Section = {
  value: string;
  name: string;
  children?: { value: string; name: string }[];
};

export const sections: Section[] = [
  {
    value: 'themeprovider',
    name: 'ThemeProvider',
  },
  {
    value: 'hooks',
    name: 'Hooks',
  },
  {
    value: 'layouts',
    name: 'Layouts',
    children: [
      { value: 'columns', name: 'Columns' },
      { value: 'wizard', name: 'Wizard' },
    ],
  },
  {
    value: 'containers',
    name: 'Containers',
    children: [
      { value: 'accordion', name: 'Accordion' },
      { value: 'paper', name: 'Paper' },
      { value: 'chip', name: 'Chip' },
      { value: 'list', name: 'List' },
      { value: 'slab', name: 'Slab' },
      { value: 'tile', name: 'Tile' },
    ],
  },
  {
    value: 'text',
    name: 'Text',
    children: [
      { value: 'typography', name: 'Typography' },
      { value: 'codeblock', name: 'CodeBlock' },
    ],
  },
  {
    value: 'display',
    name: 'Display',
    children: [
      { value: 'avatar', name: 'Avatar' },
      { value: 'badge', name: 'Badge' },
      { value: 'divider', name: 'Divider' },
      { value: 'info', name: 'Info' },
    ],
  },
  {
    value: 'inputs',
    name: 'Inputs',
    children: [
      { value: 'text', name: 'TextInput' },
      { value: 'textarea', name: 'Textarea' },
      { value: 'select', name: 'Select' },
      { value: 'autocomplete', name: 'Autocomplete' },
      { value: 'multiselect', name: 'MultiSelect' },
      { value: 'checkbox', name: 'Checkbox' },
      { value: 'date', name: 'DateInput' },
      { value: 'calendar', name: 'Calendar' },
      { value: 'multiple', name: 'MultiPicker' },
      { value: 'radio', name: 'RadioGroup' },
      { value: 'toggle', name: 'Switch' },
      { value: 'slider', name: 'Slider' },
      { value: 'validation', name: 'Forms & validation' },
    ],
  },
  {
    value: 'buttons',
    name: 'Buttons',
    children: [
      { value: 'button', name: 'Button' },
      { value: 'togglegroup', name: 'ToggleGroup' },
      { value: 'iconbutton', name: 'IconButton' },
      { value: 'fab', name: 'Fab' },
      { value: 'tab', name: 'Tab' },
      { value: 'tabs', name: 'Tabs' },
    ],
  },
  {
    value: 'navigation',
    name: 'Navigation',
    children: [
      { value: 'navigationbar', name: 'NavigationBar' },
      { value: 'appbar', name: 'AppBar' },
      { value: 'search', name: 'Search' },
    ],
  },
  {
    value: 'overlay',
    name: 'Overlay',
    children: [
      { value: 'drawer', name: 'Drawer' },
      { value: 'plane', name: 'Plane' },
      { value: 'tooltip', name: 'Tooltip' },
      { value: 'toast', name: 'Toast' },
    ],
  },
  {
    value: 'tables',
    name: 'Tables',
    children: [
      { value: 'table', name: 'Table' },
      { value: 'virtualtable', name: 'VirtualTable' },
    ],
  },
  {
    value: 'icons',
    name: 'Icons',
  },
  {
    value: 'breadcrumbs',
    name: 'Breadcrumbs',
  },
  {
    value: 'modal',
    name: 'Modal',
  },
  {
    value: 'menu',
    name: 'Menu',
  },
  {
    value: 'pagination',
    name: 'Pagination',
  },
  {
    value: 'loading',
    name: 'Loading states',
  },
];

// Top-level pages have no group.
export type SearchPage = { path: string; name: string; group?: string };

/** Every reachable page, flattened, with paths built the same way the sidebar builds them. */
export const searchPages = (): SearchPage[] => {
  const pages: SearchPage[] = [{ path: '/', name: 'Getting started' }];

  for (const section of sections) {
    if (!section.children?.length) {
      pages.push({ path: `/${section.value}`, name: section.name });
      continue;
    }

    for (const child of section.children) {
      pages.push({ path: `/${section.value}/${child.value}`, name: child.name, group: section.name });
    }
  }

  return pages;
};
