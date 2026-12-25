'use client';

import { Chip, CodeBlock, Divider, Typography, useTheme } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';



const DeletableChips = () => {
  const [chips, setChips] = useState([
    { value: 1, title: 'Design' },
    { value: 2, title: 'Engineering' },
    { value: 3, title: 'Research' },
  ]);

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      {chips.map((chip) => (
        <Chip
          key={chip.value}
          title={chip.title}
          value={chip.value}
          onDelete={(e, value) => setChips(chips.filter((c) => c.value !== value))}
        />
      ))}
      {!chips.length ? (
        <Chip
          title='Reset'
          value='reset'
          filled
          onClick={() => setChips([
            { value: 1, title: 'Design' },
            { value: 2, title: 'Engineering' },
            { value: 3, title: 'Research' },
          ])}
        />
      ) : null}
    </div>
  );
};

const CountChips = () => {
  const [selected, setSelected] = useState<string | number>('open');

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      {[
        { value: 'open', title: 'Open', count: 12 },
        { value: 'review', title: 'In review', count: 3 },
        { value: 'closed', title: 'Closed', count: 48 },
      ].map((chip) => (
        <Chip
          key={chip.value}
          title={chip.title}
          value={chip.value}
          count={chip.count}
          filled={selected === chip.value}
          onClick={(e, value) => setSelected(value)}
          square
        />
      ))}
    </div>
  );
};

export default function Page() {
  const theme = useTheme();
  const [clickableFilled, setClickableFilled] = useState(false);
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Chip</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Chips are compact elements that represent an attribute, entity, or action.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Chip title='Standard chip' value={1} />
      <CodeBlock code={`
        import { Chip } from '@esmalley/react-material-ui';

        <Chip title='Standard chip' value={1} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Filled</Typography>
      <Chip title='Filled chip' value={1} filled />
      <CodeBlock code={`
        import { Chip } from '@esmalley/react-material-ui';

        <Chip title='Filled chip' value={1} filled />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Clickable</Typography>
      <Chip
        title='Clickable'
        value={1}
        filled={clickableFilled}
        onClick={() => setClickableFilled(!clickableFilled)}
      />
      <CodeBlock code={`
        import { useState } from 'react';
        import { Chip } from '@esmalley/react-material-ui';

        const [isActive, setIsActive] = useState(false);

        <Chip
          title='Clickable'
          value={1}
          filled={isActive}
          onClick={() => setIsActive(!isActive)}
        />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Deletable</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Supplying <code>onDelete</code>{' '}adds a trailing cancel icon. The icon is its own tab stop and
        stops the event propagating, so removing a chip never also fires <code>onClick</code>{' '}&mdash; you
        can safely use both on the same chip.
      </Typography>
      <DeletableChips />
      <CodeBlock code={`
        import { useState } from 'react';
        import { Chip } from '@esmalley/react-material-ui';

        const [chips, setChips] = useState([
          { value: 1, title: 'Design' },
          { value: 2, title: 'Engineering' },
        ]);

        {chips.map((chip) => (
          <Chip
            key={chip.value}
            title={chip.title}
            value={chip.value}
            onDelete={(e, value) => setChips(chips.filter((c) => c.value !== value))}
          />
        ))}
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Count</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>count</code>{' '}adds a colored box at the end of the chip. <code>square</code>{' '}swaps the pill
        for squared corners, and works with or without a count.
      </Typography>
      <CountChips />
      <CodeBlock code={`
        import { useState } from 'react';
        import { Chip } from '@esmalley/react-material-ui';

        const [selected, setSelected] = useState<string | number>('open');

        {[
          { value: 'open', title: 'Open', count: 12 },
          { value: 'review', title: 'In review', count: 3 },
          { value: 'closed', title: 'Closed', count: 48 },
        ].map((chip) => (
          <Chip
            key={chip.value}
            title={chip.title}
            value={chip.value}
            count={chip.count}
            filled={selected === chip.value}
            onClick={(e, value) => setSelected(value)}
            square
          />
        ))}
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Count color</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The box is blue, and green when the chip is filled. <code>countStyle</code>{' '}overrides either; the
        number is white unless you also pass a <code>color</code>.
      </Typography>
      <Chip title='Overdue' value='overdue' count={4} countStyle={{ backgroundColor: theme.red[700] }} square />
      <CodeBlock code={`
        import { Chip, useTheme } from '@esmalley/react-material-ui';

        const theme = useTheme();

        <Chip title='Overdue' value='overdue' count={4} countStyle={{ backgroundColor: theme.red[700] }} square />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='The chip is keyboard operable only when onClick is supplied. The delete affordance is always reachable and stops the click from propagating, so deleting never also fires onClick.'
        rows={[
          { name: 'title', type: 'string', required: true, description: 'Chip label.' },
          { name: 'value', type: 'string | number', required: true, description: 'Passed back as the second argument to onClick and onDelete.' },
          { name: 'count', type: 'string | number', description: 'Shown in a colored box at the end of the chip. Zero is shown.' },
          { name: 'countStyle', type: 'React.CSSProperties', default: '{}', description: 'Merged last onto the count box. Set backgroundColor to change its color.' },
          { name: 'square', type: 'boolean', default: 'false', description: 'Squared corners instead of a pill.' },
          { name: 'filled', type: 'boolean', description: 'Solid fill instead of the outlined treatment. On a clickable chip, pass true or false so screen readers announce whether it is selected.' },
          { name: 'onClick', type: '(e: React.SyntheticEvent, value) => void', description: 'Makes the chip interactive: pointer cursor, hover shade, tab stop, Enter and Space.' },
          { name: 'onDelete', type: '(e: React.SyntheticEvent, value) => void', description: 'Adds a trailing cancel icon with its own tab stop and Enter/Space handling.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged last.' },
        ]}
      />
    </div>
  );
}
