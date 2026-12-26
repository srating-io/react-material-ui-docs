'use client';

import { CodeBlock, Divider, ToggleGroup, Typography } from '@esmalley/react-material-ui';
import GridViewIcon from '@esmalley/react-material-icons/GridView';
import ViewListIcon from '@esmalley/react-material-icons/ViewList';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const ranges = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Season', value: 'season' },
];

const Range = () => {
  const [range, setRange] = useState('week');

  return <ToggleGroup options={ranges} value={range} onChange={setRange} ariaLabel='Range' />;
};

const Layout = () => {
  const [layout, setLayout] = useState('grid');

  return (
    <ToggleGroup
      iconOnly
      ariaLabel='Layout'
      options={[
        { label: 'Grid', value: 'grid', icon: <GridViewIcon style={{ fontSize: 20 }} /> },
        { label: 'List', value: 'list', icon: <ViewListIcon style={{ fontSize: 20 }} /> },
      ]}
      value={layout}
      onChange={setLayout}
    />
  );
};

const Positions = () => {
  const [positions, setPositions] = useState(['guard']);

  return (
    <ToggleGroup
      multiple
      fullWidth
      ariaLabel='Positions'
      options={[
        { label: 'Guard', value: 'guard' },
        { label: 'Forward', value: 'forward' },
        { label: 'Center', value: 'center' },
      ]}
      value={positions}
      onChange={setPositions}
    />
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>ToggleGroup</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Joined buttons for switching between two to five short options that should all be in view. For more than that use a
        Select.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        One option is always picked. Clicking the picked one does nothing.
      </Typography>
      <Range />
      <CodeBlock code={`
        import { ToggleGroup } from '@esmalley/react-material-ui';

        const ranges = [
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Season', value: 'season' },
        ];

        const Range = () => {
          const [range, setRange] = useState('week');

          return <ToggleGroup options={ranges} value={range} onChange={setRange} ariaLabel='Range' />;
        };

        <Range />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Icons only</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The labels are still read out by a screen reader, and show on hover.
      </Typography>
      <Layout />
      <CodeBlock code={`
        import { ToggleGroup } from '@esmalley/react-material-ui';
        import GridViewIcon from '@esmalley/react-material-icons/GridView';
        import ViewListIcon from '@esmalley/react-material-icons/ViewList';

        const Layout = () => {
          const [layout, setLayout] = useState('grid');

          return (
            <ToggleGroup
              iconOnly
              ariaLabel='Layout'
              options={[
                { label: 'Grid', value: 'grid', icon: <GridViewIcon style={{ fontSize: 20 }} /> },
                { label: 'List', value: 'list', icon: <ViewListIcon style={{ fontSize: 20 }} /> },
              ]}
              value={layout}
              onChange={setLayout}
            />
          );
        };

        <Layout />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Multiple, full width</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        With <code>multiple</code>{' '}each button turns on and off by itself, and none at all is allowed.
      </Typography>
      <div style={{ maxWidth: 400 }}>
        <Positions />
      </div>
      <CodeBlock code={`
        import { ToggleGroup } from '@esmalley/react-material-ui';

        const Positions = () => {
          const [positions, setPositions] = useState(['guard']);

          return (
            <ToggleGroup
              multiple
              fullWidth
              ariaLabel='Positions'
              options={[
                { label: 'Guard', value: 'guard' },
                { label: 'Forward', value: 'forward' },
                { label: 'Center', value: 'center' },
              ]}
              value={positions}
              onChange={setPositions}
            />
          );
        };

        <div style={{ maxWidth: 400 }}>
          <Positions />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Disabled</Typography>
      <ToggleGroup
        options={[{ label: 'Live', value: 1 }, { label: 'Archive', value: 2, disabled: true }]}
        value={1}
        onChange={() => {}}
      />
      <ToggleGroup
        disabled
        options={[{ label: 'Live', value: 1 }, { label: 'Archive', value: 2 }]}
        value={1}
        onChange={() => {}}
        style={{ marginLeft: 10 }}
      />
      <CodeBlock code={`
        import { ToggleGroup } from '@esmalley/react-material-ui';

        <ToggleGroup
          options={[{ label: 'Live', value: 1 }, { label: 'Archive', value: 2, disabled: true }]}
          value={1}
          onChange={() => {}}
        />
        <ToggleGroup
          disabled
          options={[{ label: 'Live', value: 1 }, { label: 'Archive', value: 2 }]}
          value={1}
          onChange={() => {}}
          style={{ marginLeft: 10 }}
        />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as ToggleGroupProps<T>, where T comes from the values of the options.'
        rows={[
          { name: "options", type: "ToggleOption[]", required: true, description: "The buttons, in order." },
          { name: "value", type: "T | null | undefined, or T[] with multiple", required: true, description: "What is picked." },
          { name: "onChange", type: "(value) => void", required: true, description: "Called with the new value. With multiple, an array in the order of the options." },
          { name: "multiple", type: "boolean", default: "false", description: "Lets any number be on." },
          { name: "iconOnly", type: "boolean", default: "false", description: "Hides the labels. An option without an icon keeps its label." },
          { name: "fullWidth", type: "boolean", default: "false", description: "Stretches across the container, every button the same width." },
          { name: "disabled", type: "boolean", default: "false", description: "Blocks the whole group." },
          { name: "ariaLabel", type: "string", description: "Names the group for a screen reader." },
          { name: "style / buttonStyle", type: "React.CSSProperties", default: "{}", description: "Merged into the group and into each button." },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>ToggleOption</Typography>
      <PropsTable
        rows={[
          { name: "label", type: "string", required: true, description: "Text of the button." },
          { name: "value", type: "string | number", required: true, description: "What onChange is called with." },
          { name: "icon", type: "React.JSX.Element", description: "Sits before the label." },
          { name: "disabled", type: "boolean", default: "false", description: "Blocks this one button." },
        ]}
      />
    </div>
  );
}
