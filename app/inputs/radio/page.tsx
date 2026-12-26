'use client';

import { Button, CodeBlock, Divider, Inputs, RadioGroup, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const plans = [
  { label: 'Free', value: 0 },
  { label: 'Basic', value: 10 },
  { label: 'Pro', value: 25 },
];

const Controlled = () => {
  const [price, setPrice] = useState<string | number>(10);

  return (
    <>
      <RadioGroup label='Plan' options={plans} value={price} onChange={setPrice} />
      <Typography type='body2'>That is ${price} a month.</Typography>
    </>
  );
};

const Form = () => {
  const [inputHandler] = useState(() => new Inputs());
  const [triggerValidation, setTriggerValidation] = useState(false);
  const [errors, setErrors] = useState<number | null>(null);

  const handleSave = () => {
    setTriggerValidation(true);
    setErrors(inputHandler.getErrors().length);
  };

  return (
    <>
      <RadioGroup label='Plan' options={plans} required inputHandler={inputHandler} triggerValidation={triggerValidation} />
      <div style={{ marginTop: 10 }}>
        <Button title='Save' value='save' onClick={handleSave} />
      </div>
      {errors !== null ? <Typography type='body2' style={{ marginTop: 10 }}>{errors ? 'Pick a plan first' : 'Saved'}</Typography> : ''}
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>RadioGroup</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Pick exactly one of a few options that are all worth showing. Use a Select once the list gets long. Tab enters
        the group and the arrow keys move between options.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <RadioGroup label='Plan' options={plans} />
      <CodeBlock code={`
        import { RadioGroup } from '@esmalley/react-material-ui';

        const plans = [
          { label: 'Free', value: 0 },
          { label: 'Basic', value: 10 },
          { label: 'Pro', value: 25 },
        ];

        <RadioGroup label='Plan' options={plans} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Row</Typography>
      <RadioGroup label='Plan' options={plans} defaultValue={10} row />
      <CodeBlock code={`
        import { RadioGroup } from '@esmalley/react-material-ui';

        <RadioGroup label='Plan' options={plans} defaultValue={10} row />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Controlled</Typography>
      <Controlled />
      <CodeBlock code={`
        import { RadioGroup, Typography } from '@esmalley/react-material-ui';

        const Controlled = () => {
          const [price, setPrice] = useState<string | number>(10);

          return (
            <>
              <RadioGroup label='Plan' options={plans} value={price} onChange={setPrice} />
              <Typography type='body2'>That is \${price} a month.</Typography>
            </>
          );
        };

        <Controlled />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Required</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Press Save before picking one. The Free plan has a value of 0, which counts as an answer.
      </Typography>
      <Form />
      <CodeBlock code={`
        import { Button, Inputs, RadioGroup, Typography } from '@esmalley/react-material-ui';

        const Form = () => {
          const [inputHandler] = useState(() => new Inputs());
          const [triggerValidation, setTriggerValidation] = useState(false);
          const [errors, setErrors] = useState<number | null>(null);

          const handleSave = () => {
            setTriggerValidation(true);
            setErrors(inputHandler.getErrors().length);
          };

          return (
            <>
              <RadioGroup label='Plan' options={plans} required inputHandler={inputHandler} triggerValidation={triggerValidation} />
              <div style={{ marginTop: 10 }}>
                <Button title='Save' value='save' onClick={handleSave} />
              </div>
              {errors !== null ? <Typography type='body2' style={{ marginTop: 10 }}>{errors ? 'Pick a plan first' : 'Saved'}</Typography> : ''}
            </>
          );
        };

        <Form />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Disabled</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        One option, or the whole group.
      </Typography>
      <RadioGroup
        row
        defaultValue='email'
        options={[
          { label: 'Email', value: 'email' },
          { label: 'Text message', value: 'sms', disabled: true },
        ]}
      />
      <RadioGroup options={plans} defaultValue={10} disabled row />
      <CodeBlock code={`
        import { RadioGroup } from '@esmalley/react-material-ui';

        <RadioGroup
          row
          defaultValue='email'
          options={[
            { label: 'Email', value: 'email' },
            { label: 'Text message', value: 'sms', disabled: true },
          ]}
        />
        <RadioGroup options={plans} defaultValue={10} disabled row />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as RadioGroupProps. Unlike MultiPicker with isRadio, a picked option cannot be unpicked, and onChange keeps the type of the value.'
        rows={[
          { name: "options", type: "RadioOption[]", required: true, description: "The choices." },
          { name: "value", type: "string | number | null", description: "The picked value. null means nothing is picked." },
          { name: "defaultValue", type: "string | number | null", description: "Initial pick when uncontrolled." },
          { name: "onChange", type: "(value: string | number) => void", description: "Called with the new value." },
          { name: "label", type: "string", description: "Text above the group, which also names it." },
          { name: "row", type: "boolean", default: "false", description: "Lays the options out side by side. They wrap when there is no room." },
          { name: "required", type: "boolean", default: "false", description: "Something must be picked." },
          { name: "inputHandler", type: "Inputs", description: "Registers the group with a form, see Forms and validation." },
          { name: "triggerValidation", type: "boolean", default: "false", description: "Shows the error on a group nobody has touched yet." },
          { name: "error / errorMessage / showError", type: "boolean / string / boolean", description: "The same as every other input. The message takes no space until there is one." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables every option." },
          { name: "name", type: "string", description: "Name for a native form submission. Generated when omitted." },
          { name: "ariaLabel", type: "string", description: "Names the group for a screen reader when there is no visible label." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the box around the options." },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>RadioOption</Typography>
      <PropsTable
        rows={[
          { name: "label", type: "string", required: true, description: "Text beside the button." },
          { name: "value", type: "string | number", required: true, description: "What onChange is called with." },
          { name: "disabled", type: "boolean", default: "false", description: "Blocks this one option." },
        ]}
      />
    </div>
  );
}
