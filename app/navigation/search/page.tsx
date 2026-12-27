'use client';

import { CodeBlock, Divider, getToaster, Search, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const teams = ['Duke', 'Kansas', 'Kentucky', 'Michigan', 'North Carolina', 'UCLA'];

const Demo = () => {
  const [text, setText] = useState('');

  const options = teams
    .filter((team) => team.toLowerCase().includes(text.toLowerCase()))
    .map((team) => ({
      value: team,
      label: team,
      group: 'Teams',
      selectable: true,
      onSelect: () => getToaster().add(`Picked ${team}`, 'info'),
    }));

  return <Search value={text} onChange={setText} options={options} placeholder='Search teams' />;
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Search</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A search bar with its results in a panel below. You find the results, and each one says what happens when it is
        picked. To fill in a form field from a list, use an Autocomplete.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <div style={{ maxWidth: 480, marginBottom: 16 }}>
        <Demo />
      </div>
      <CodeBlock code={`
        import { Search } from '@esmalley/react-material-ui';

        const [text, setText] = useState('');

        const options = teams
          .filter((team) => team.toLowerCase().includes(text.toLowerCase()))
          .map((team) => ({
            value: team,
            label: team,
            group: 'Teams',
            selectable: true,
            onSelect: () => getToaster().add(\`Picked \${team}\`, 'info'),
          }));

        <Search value={text} onChange={setText} options={options} placeholder='Search teams' />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Loading and empty</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Type in either one. The panel says so while <code>loading</code>, and when there are no options.
      </Typography>
      <div style={{ maxWidth: 480, marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Search options={[]} loading ariaLabel='Loading example' />
        <Search options={[]} ariaLabel='Empty example' />
      </div>
      <CodeBlock code={`
        <Search options={[]} loading />
        <Search options={[]} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: 'options', type: 'MenuOption[]', required: true, description: 'The results for the current text, the same shape a Menu takes. Picking one clears the bar and calls its onSelect.' },
          { name: 'value', type: 'string', description: 'The text. Leave it out and the bar keeps its own.' },
          { name: 'onChange', type: '(text: string) => void', description: "Called as the text is typed, and with '' when it is cleared or a result is picked." },
          { name: 'onSubmit', type: '(text: string) => void', description: 'Enter with no result highlighted.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Shows loadingText while there are no options.' },
          { name: 'placeholder', type: 'string', default: "'Search'", description: 'Shown in the empty bar.' },
          { name: 'ariaLabel', type: 'string', description: 'Names the bar for a screen reader. Falls back to the placeholder.' },
          { name: 'noOptionsText / loadingText', type: 'string', default: "'No results' / 'Loading...'", description: 'The row in place of results.' },
          { name: 'autoFocus', type: 'boolean', default: 'false', description: 'Focuses the bar on mount.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Blocks typing.' },
          { name: 'style / menuStyle', type: 'React.CSSProperties', default: '{}', description: 'Merged into the bar and into the results panel.' },
          { name: 'ref', type: 'RefObject<HTMLInputElement | null>', description: 'Attaches to the input.' },
        ]}
      />
    </div>
  );
}
