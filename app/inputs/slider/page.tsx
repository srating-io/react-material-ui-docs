'use client';

import { CodeBlock, Divider, Slider, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const PriceRange = () => {
  const [price, setPrice] = useState<[number, number]>([20, 80]);

  return (
    <Slider
      label='Price'
      value={price}
      onChange={setPrice}
      showValue
      formatValue={(value) => `$${value}`}
    />
  );
};

const Settle = () => {
  const [live, setLive] = useState(30);
  const [settled, setSettled] = useState(30);

  return (
    <>
      <Slider label='Drag me' value={live} onChange={setLive} onChangeEnd={setSettled} />
      <Typography type='body2'>Now {live}, last settled on {settled}</Typography>
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Slider</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Pick a number, or a range of them, by dragging. Use it where the rough position matters more than the exact
        value. Arrow keys move by one step, Page Up and Page Down by more, and Home and End go to the ends.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Slider label='Volume' defaultValue={40} showValue style={{ maxWidth: 400 }} />
      <CodeBlock code={`
        import { Slider } from '@esmalley/react-material-ui';

        <Slider label='Volume' defaultValue={40} showValue style={{ maxWidth: 400 }} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Range</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Pass a pair of numbers. The handles stop at each other and never cross.
      </Typography>
      <div style={{ maxWidth: 400 }}>
        <PriceRange />
      </div>
      <CodeBlock code={`
        import { Slider } from '@esmalley/react-material-ui';

        const PriceRange = () => {
          const [price, setPrice] = useState<[number, number]>([20, 80]);

          return (
            <Slider
              label='Price'
              value={price}
              onChange={setPrice}
              showValue
              formatValue={(value) => \`$\${value}\`}
            />
          );
        };

        <div style={{ maxWidth: 400 }}>
          <PriceRange />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Steps</Typography>
      <Slider label='Rating' min={0} max={5} step={0.5} defaultValue={3.5} showValue style={{ maxWidth: 400 }} />
      <CodeBlock code={`
        import { Slider } from '@esmalley/react-material-ui';

        <Slider label='Rating' min={0} max={5} step={0.5} defaultValue={3.5} showValue style={{ maxWidth: 400 }} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>When it settles</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>onChange</code>{' '}runs on every step. <code>onChangeEnd</code>{' '}runs once, when the handle is let go, so
        put a request or anything slow there.
      </Typography>
      <div style={{ maxWidth: 400 }}>
        <Settle />
      </div>
      <CodeBlock code={`
        import { Slider, Typography } from '@esmalley/react-material-ui';

        const Settle = () => {
          const [live, setLive] = useState(30);
          const [settled, setSettled] = useState(30);

          return (
            <>
              <Slider label='Drag me' value={live} onChange={setLive} onChangeEnd={setSettled} />
              <Typography type='body2'>Now {live}, last settled on {settled}</Typography>
            </>
          );
        };

        <div style={{ maxWidth: 400 }}>
          <Settle />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Color and disabled</Typography>
      <Slider ariaLabel='Colored' color='#e53935' defaultValue={60} style={{ maxWidth: 400 }} />
      <Slider ariaLabel='Disabled' disabled defaultValue={60} style={{ maxWidth: 400 }} />
      <CodeBlock code={`
        import { Slider } from '@esmalley/react-material-ui';

        <Slider ariaLabel='Colored' color='#e53935' defaultValue={60} style={{ maxWidth: 400 }} />
        <Slider ariaLabel='Disabled' disabled defaultValue={60} style={{ maxWidth: 400 }} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as SliderProps<T>, where T is a SliderValue: number | [number, number]. onChange gets back the same shape you pass in. A click on the track moves a single handle; a range is moved by its handles.'
        rows={[
          { name: "value", type: "number | [number, number]", description: "The controlled value. A pair makes it a range." },
          { name: "defaultValue", type: "number | [number, number]", default: "min", description: "Initial value when uncontrolled." },
          { name: "onChange", type: "(value) => void", description: "Called on every step of a drag." },
          { name: "onChangeEnd", type: "(value) => void", description: "Called once a drag or key press settles." },
          { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "The bounds, and how far one step moves." },
          { name: "label", type: "string", description: "Text above the track, which also names it." },
          { name: "showValue", type: "boolean", default: "false", description: "Shows the value on the right, above the track." },
          { name: "formatValue", type: "(value: number) => string", default: "String", description: "Formats the shown value and what a screen reader says." },
          { name: "disabled", type: "boolean", default: "false", description: "Fades the control and blocks interaction." },
          { name: "color", type: "string", default: "theme.info.main", description: "Color of the handles and the filled track." },
          { name: "name", type: "string", description: "Name for a native form submission. A range submits it twice." },
          { name: "ariaLabel", type: "string", description: "Names the slider when there is no visible label." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the container." },
        ]}
      />
    </div>
  );
}
