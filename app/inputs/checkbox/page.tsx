'use client';

import { Button, Checkbox, CodeBlock, Columns, Divider, Inputs, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const sports = ['Basketball', 'Football', 'Hockey'];

const Group = () => {
  const [picked, setPicked] = useState<string[]>(['Football']);

  return (
    <>
      <Checkbox
        label='All sports'
        value={picked.length === sports.length}
        indeterminate={picked.length > 0 && picked.length < sports.length}
        onChange={(checked) => setPicked(checked ? sports : [])}
      />
      <div style={{ paddingLeft: 24 }}>
        {sports.map((sport) => (
          <Checkbox
            key={sport}
            label={sport}
            value={picked.includes(sport)}
            onChange={(checked) => setPicked(checked ? [...picked, sport] : picked.filter((p) => p !== sport))}
          />
        ))}
      </div>
    </>
  );
};

const Form = () => {
  const [inputHandler] = useState(() => new Inputs());
  const [triggerValidation, setTriggerValidation] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setTriggerValidation(true);
    setSaved(inputHandler.getErrors().length === 0);
  };

  return (
    <>
      <Checkbox
        inputHandler={inputHandler}
        label={<>I agree to the <Typography type='a' href='#terms'>terms</Typography></>}
        required
        errorMessage='You have to agree first'
        triggerValidation={triggerValidation}
        onChange={() => setSaved(false)}
      />
      <div style={{ marginTop: 10 }}>
        <Button title={saved ? 'Saved' : 'Save'} value='save' onClick={handleSave} />
      </div>
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Checkbox</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A box to tick, for agreeing to something or picking any number of options. Use a Switch for a setting that
        takes effect straight away. It is a native checkbox underneath, so Tab, Space and form submission all work.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Columns numberOfColumns={3}>
        <Checkbox label='Unticked' />
        <Checkbox label='Ticked' defaultChecked />
        <Checkbox label='Some of a group' indeterminate />
      </Columns>
      <CodeBlock code={`
        import { Checkbox, Columns } from '@esmalley/react-material-ui';

        <Columns numberOfColumns={3}>
          <Checkbox label='Unticked' />
          <Checkbox label='Ticked' defaultChecked />
          <Checkbox label='Some of a group' indeterminate />
        </Columns>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Select all</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>indeterminate</code>{' '}only changes how the box looks. What is ticked stays in your own state.
      </Typography>
      <Group />
      <CodeBlock code={`
        import { Checkbox } from '@esmalley/react-material-ui';

        const sports = ['Basketball', 'Football', 'Hockey'];

        const Group = () => {
          const [picked, setPicked] = useState<string[]>(['Football']);

          return (
            <>
              <Checkbox
                label='All sports'
                value={picked.length === sports.length}
                indeterminate={picked.length > 0 && picked.length < sports.length}
                onChange={(checked) => setPicked(checked ? sports : [])}
              />
              <div style={{ paddingLeft: 24 }}>
                {sports.map((sport) => (
                  <Checkbox
                    key={sport}
                    label={sport}
                    value={picked.includes(sport)}
                    onChange={(checked) => setPicked(checked ? [...picked, sport] : picked.filter((p) => p !== sport))}
                  />
                ))}
              </div>
            </>
          );
        };

        <Group />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Required</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Press Save without ticking the box. The label takes an element, so it can hold a link.
      </Typography>
      <Form />
      <CodeBlock code={`
        import { Button, Checkbox, Inputs, Typography } from '@esmalley/react-material-ui';

        const Form = () => {
          const [inputHandler] = useState(() => new Inputs());
          const [triggerValidation, setTriggerValidation] = useState(false);
          const [saved, setSaved] = useState(false);

          const handleSave = () => {
            setTriggerValidation(true);
            setSaved(inputHandler.getErrors().length === 0);
          };

          return (
            <>
              <Checkbox
                inputHandler={inputHandler}
                label={<>I agree to the <Typography type='a' href='#terms'>terms</Typography></>}
                required
                errorMessage='You have to agree first'
                triggerValidation={triggerValidation}
                onChange={() => setSaved(false)}
              />
              <div style={{ marginTop: 10 }}>
                <Button title={saved ? 'Saved' : 'Save'} value='save' onClick={handleSave} />
              </div>
            </>
          );
        };

        <Form />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Disabled</Typography>
      <Columns numberOfColumns={3}>
        <Checkbox label='Disabled' disabled />
        <Checkbox label='Disabled and ticked' disabled value />
      </Columns>
      <CodeBlock code={`
        import { Checkbox, Columns } from '@esmalley/react-material-ui';

        <Columns numberOfColumns={3}>
          <Checkbox label='Disabled' disabled />
          <Checkbox label='Disabled and ticked' disabled value />
        </Columns>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Without a label</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        In a table row, for example. Pass <code>ariaLabel</code>{' '}so a screen reader can name it.
      </Typography>
      <Checkbox ariaLabel='Select row 1' />
      <CodeBlock code={`
        import { Checkbox } from '@esmalley/react-material-ui';

        <Checkbox ariaLabel='Select row 1' />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as CheckboxProps. A click on the label ticks the box.'
        rows={[
          { name: "value", type: "boolean", description: "The controlled state. Note this is value, not checked, the same as Switch." },
          { name: "defaultChecked", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
          { name: "onChange", type: "(value: boolean) => void", description: "Called with the new state." },
          { name: "label", type: "React.ReactNode", description: "Text or an element beside the box." },
          { name: "indeterminate", type: "boolean", default: "false", description: "Shows a dash, for a parent of partly ticked children. It does not change value." },
          { name: "required", type: "boolean", default: "false", description: "Must be ticked. The error shows once the box has been touched." },
          { name: "inputHandler", type: "Inputs", description: "Registers the checkbox with a form, see Forms and validation." },
          { name: "triggerValidation", type: "boolean", default: "false", description: "Shows the error on a box nobody has touched yet." },
          { name: "error / errorMessage / showError", type: "boolean / string / boolean", description: "The same as every other input. The message takes no space until there is one." },
          { name: "disabled", type: "boolean", default: "false", description: "Fades the control and blocks interaction." },
          { name: "name", type: "string", description: "Name for a native form submission." },
          { name: "ariaLabel", type: "string", description: "Names the box for a screen reader when there is no visible label." },
          { name: "onFocus / onBlur", type: "(e) => void", description: "Native focus events." },
          { name: "ref", type: "RefObject<HTMLInputElement | null>", description: "Attaches to the native input." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the label row." },
        ]}
      />
    </div>
  );
}
