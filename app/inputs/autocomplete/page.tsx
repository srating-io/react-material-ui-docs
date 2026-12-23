'use client';

import { Autocomplete, AutocompleteOption, CodeBlock, Columns, Divider, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useRef, useState } from 'react';

const teams: AutocompleteOption[] = [
  { label: 'Boston Celtics', value: 1, group: 'East' },
  { label: 'Detroit Pistons', value: 2, group: 'East' },
  { label: 'Miami Heat', value: 3, group: 'East' },
  { label: 'Denver Nuggets', value: 4, group: 'West' },
  { label: 'Golden State Warriors', value: 5, group: 'West' },
  { label: 'Los Angeles Lakers', value: 6, group: 'West' },
];

const Remote = () => {
  const [results, setResults] = useState<AutocompleteOption[]>([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // stands in for a request, and waits for a pause in the typing before it goes out
  const handleSearch = (text: string) => {
    window.clearTimeout(timer.current);
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setResults(teams.filter((team) => team.label.toLowerCase().includes(text.toLowerCase())));
      setLoading(false);
    }, 600);
  };

  return <Autocomplete label='Team' placeholder='Type to search' options={results} loading={loading} onSearch={handleSearch} />;
};

const FreeText = () => {
  const [value, setValue] = useState<string | number | null>(null);

  return (
    <>
      <Autocomplete label='Team' placeholder='Pick one or type your own' options={teams} freeText value={value} onChange={setValue} />
      <Typography type='body2'>Value: {JSON.stringify(value)}</Typography>
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Autocomplete</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A text input that narrows a list as you type. Use it when a Select would be too long to scroll. What you type is
        only a search: leave the field without picking and it goes back to the last pick.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Click it, or Tab to it and press the down arrow. Enter picks the highlighted row.
      </Typography>
      <Columns numberOfColumns={3}>
        <Autocomplete placeholder='Outlined' options={teams} variant='outlined' />
        <Autocomplete placeholder='Filled' options={teams} variant='filled' />
        <Autocomplete placeholder='Standard' options={teams} variant='standard' />
      </Columns>
      <CodeBlock code={`
        import { Autocomplete, AutocompleteOption, Columns } from '@esmalley/react-material-ui';

        const teams: AutocompleteOption[] = [
          { label: 'Boston Celtics', value: 1, group: 'East' },
          { label: 'Detroit Pistons', value: 2, group: 'East' },
          { label: 'Miami Heat', value: 3, group: 'East' },
          { label: 'Denver Nuggets', value: 4, group: 'West' },
          { label: 'Golden State Warriors', value: 5, group: 'West' },
          { label: 'Los Angeles Lakers', value: 6, group: 'West' },
        ];

        <Columns numberOfColumns={3}>
          <Autocomplete placeholder='Outlined' options={teams} variant='outlined' />
          <Autocomplete placeholder='Filled' options={teams} variant='filled' />
          <Autocomplete placeholder='Standard' options={teams} variant='standard' />
        </Columns>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Clear, required and disabled</Typography>
      <Columns numberOfColumns={3}>
        <Autocomplete label='Clear' options={teams} defaultValue={4} clear />
        <Autocomplete label='Required' options={teams} required />
        <Autocomplete label='Disabled' options={teams} defaultValue={4} disabled />
      </Columns>
      <CodeBlock code={`
        import { Autocomplete, Columns } from '@esmalley/react-material-ui';

        <Columns numberOfColumns={3}>
          <Autocomplete label='Clear' options={teams} defaultValue={4} clear />
          <Autocomplete label='Required' options={teams} required />
          <Autocomplete label='Disabled' options={teams} defaultValue={4} disabled />
        </Columns>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Searching a server</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Pass <code>onSearch</code>{' '}and the options are shown as they come, with no filtering here. Hold the request back until
        the typing pauses, the way this does.
      </Typography>
      <div style={{ maxWidth: 400 }}>
        <Remote />
      </div>
      <CodeBlock code={`
        import { Autocomplete, AutocompleteOption } from '@esmalley/react-material-ui';

        const Remote = () => {
          const [results, setResults] = useState<AutocompleteOption[]>([]);
          const [loading, setLoading] = useState(false);
          const timer = useRef<number | undefined>(undefined);

          // stands in for a request, and waits for a pause in the typing before it goes out
          const handleSearch = (text: string) => {
            window.clearTimeout(timer.current);
            setLoading(true);
            timer.current = window.setTimeout(() => {
              setResults(teams.filter((team) => team.label.toLowerCase().includes(text.toLowerCase())));
              setLoading(false);
            }, 600);
          };

          return <Autocomplete label='Team' placeholder='Type to search' options={results} loading={loading} onSearch={handleSearch} />;
        };

        <div style={{ maxWidth: 400 }}>
          <Remote />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Free text</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        With <code>freeText</code>{' '}anything typed is accepted on Enter or on leaving the field. Text that spells out an
        option still picks that option.
      </Typography>
      <div style={{ maxWidth: 400 }}>
        <FreeText />
      </div>
      <CodeBlock code={`
        import { Autocomplete, Typography } from '@esmalley/react-material-ui';

        const FreeText = () => {
          const [value, setValue] = useState<string | number | null>(null);

          return (
            <>
              <Autocomplete label='Team' placeholder='Pick one or type your own' options={teams} freeText value={value} onChange={setValue} />
              <Typography type='body2'>Value: {JSON.stringify(value)}</Typography>
            </>
          );
        };

        <div style={{ maxWidth: 400 }}>
          <FreeText />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as AutocompleteProps. It also takes the shared input props: variant, label, placeholder, required, disabled, error, errorMessage, showError, triggerValidation, inputHandler, icon, clear and style, see Forms and validation. For more than one value use MultiSelect.'
        rows={[
          { name: "options", type: "AutocompleteOption[]", required: true, description: "The choices, or the current results when onSearch is set." },
          { name: "value", type: "string | number | null", description: "The picked value. null means nothing is picked." },
          { name: "defaultValue", type: "string | number | null", default: "null", description: "Initial pick when uncontrolled." },
          { name: "onChange", type: "(value, option) => void", description: "Called on a pick, with the option. Called with (null, null) when the text is emptied, and with a null option for free text." },
          { name: "onSearch", type: "(text: string) => void", description: "Called with the text as it is typed. Turns local filtering off." },
          { name: "loading", type: "boolean", default: "false", description: "Shows loadingText in place of the options." },
          { name: "freeText", type: "boolean", default: "false", description: "Accepts text that matches no option." },
          { name: "noOptionsText", type: "string", default: "'No results'", description: "Shown when nothing matches." },
          { name: "loadingText", type: "string", default: "'Loading...'", description: "Shown while loading." },
          { name: "name", type: "string", description: "Name of the text input. A native form submission sends the label, not the value." },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>AutocompleteOption</Typography>
      <PropsTable
        rows={[
          { name: "label", type: "string", required: true, description: "Text of the row, and what typing is matched against." },
          { name: "value", type: "string | number", required: true, description: "What onChange is called with." },
          { name: "secondaryLabel", type: "string", description: "Smaller second line under the label." },
          { name: "icon", type: "React.JSX.Element", description: "Leading icon." },
          { name: "group", type: "string", description: "The first option carrying a given group renders a header above it." },
          { name: "disabled", type: "boolean", default: "false", description: "Greys the row out. The arrow keys skip it." },
        ]}
      />
    </div>
  );
}
